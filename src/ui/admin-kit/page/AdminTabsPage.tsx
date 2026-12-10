import { cn } from '@ui/lib/utils';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';

import { AdminTabsBar, type IAdminTab } from '../display/AdminTabsBar';
import { AdminPanel } from './AdminPanel';
import { useStoredTab } from './use-stored-tab';

export interface IAdminTabsPageTab extends IAdminTab {
  content: React.ReactNode;
  /** Keep the content mounted while the tab is hidden (form state survives a tab change). */
  keepMounted?: boolean;
  /** Overrides the page-wide `panel` for this tab. */
  panel?: boolean;
}

interface IAdminTabsPageProps {
  tabs: IAdminTabsPageTab[];
  /** Accessible name of the tab bar. */
  label: string;
  /** Controlled tab. Without it the page keeps the tab itself. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** localStorage key: the last tab is restored on the next visit. */
  storageKey?: string;
  /** Content inside a flush panel (default). `false` = the tab brings its own panels. */
  panel?: boolean;
  /** Tab bar full width on every screen (pages with few tabs next to a wide list). */
  fill?: boolean;
  /** Right edge of the tab row (button, menu). */
  action?: React.ReactNode;
  className?: string;
}

/** The standard module page body: tab bar, then the content of the active tab in a flush panel. */
export const AdminTabsPage: React.FC<IAdminTabsPageProps> = ({
  tabs,
  label,
  value,
  onValueChange,
  storageKey,
  panel = true,
  fill,
  action,
  className,
}) => {
  const [stored, setStored] = useStoredTab(
    tabs.map(tab => tab.value),
    tabs[0]?.value ?? '',
    storageKey
  );
  const current = value ?? stored;
  const change = (next: string) => {
    setStored(next);
    onValueChange?.(next);
  };

  const panes = tabs.map(tab => (
    <TabsContent
      key={tab.value}
      value={tab.value}
      forceMount={tab.keepMounted ? true : undefined}
      className="mt-0 data-[state=inactive]:hidden"
    >
      {(tab.panel ?? panel) ? <AdminPanel flush={true}>{tab.content}</AdminPanel> : tab.content}
    </TabsContent>
  ));
  const bar = <AdminTabsBar label={label} tabs={tabs} fill={fill} />;

  return (
    <Tabs value={current} onValueChange={change} className={cn('flex flex-col gap-4', className)}>
      {action ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {bar}
          {action}
        </div>
      ) : (
        bar
      )}
      {panes}
    </Tabs>
  );
};
