import { cn } from '@ui/lib/utils';
import { TabsList, TabsTrigger } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';

export interface IAdminTab {
  value: string;
  label: string;
  /** Before the label. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Small count after the label, hidden at 0. */
  count?: number;
}

/** Tab switch for pages and detail drawers. Scrolls sideways when the tabs do not fit. */
export const AdminTabsBar: React.FC<{
  tabs: IAdminTab[];
  label: string;
  /** Full width on every screen (detail drawers). */
  fill?: boolean;
}> = ({ tabs, label, fill = false }) => (
  <TabsList
    aria-label={label}
    className={cn(
      'h-10 w-full justify-start overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      !fill && 'sm:w-fit'
    )}
  >
    {tabs.map(tab => (
      <TabsTrigger
        key={tab.value}
        value={tab.value}
        className={cn('h-8 flex-1 px-4 font-semibold', fill ? 'shrink-0' : 'sm:flex-none')}
      >
        {tab.icon && <tab.icon aria-hidden className="mr-1.5 size-4 shrink-0" />}
        {tab.label}
        {!!tab.count && (
          <span className="ml-1.5 text-caption font-normal tabular-nums opacity-70">
            {tab.count}
          </span>
        )}
      </TabsTrigger>
    ))}
  </TabsList>
);
