import { cn } from '@ui/lib/utils';
import { Tabs } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';

import { AdminTabsBar, type IAdminTab } from '../display/AdminTabsBar';
import { AdminSearchInput } from './AdminSearchInput';

export interface IAdminToolbarFilter {
  tabs: IAdminTab[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible name of the filter tabs. */
  label: string;
}

interface IAdminToolbarProps {
  /** Search text. Without `onQuery` there is no search field. */
  query?: string;
  onQuery?: (value: string) => void;
  searchPlaceholder?: string;
  /** Segmented filter (all / active / inactive …). */
  filter?: IAdminToolbarFilter;
  /** Primary action(s) on the right: "New …" button, menu. */
  actions?: React.ReactNode;
  /** Inside a panel: padding and a line below instead of floating above the list. */
  inPanel?: boolean;
  className?: string;
}

/**
 * Bar above every admin list: search, filter tabs and the primary action.
 * Phone: search and action in one row, filter below. From `sm`: one row.
 */
export const AdminToolbar: React.FC<IAdminToolbarProps> = ({
  query = '',
  onQuery,
  searchPlaceholder,
  filter,
  actions,
  inPanel,
  className,
}) => (
  <div
    className={cn(
      'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-3 sm:flex',
      inPanel && 'border-b border-border/50 p-3',
      className
    )}
  >
    {onQuery && (
      <AdminSearchInput value={query} onChange={onQuery} placeholder={searchPlaceholder} />
    )}
    {actions && <div className="flex items-center gap-2 sm:order-last sm:ml-auto">{actions}</div>}
    {filter && (
      <Tabs
        value={filter.value}
        onValueChange={filter.onChange}
        className="col-span-2 min-w-0 sm:col-span-1"
      >
        <AdminTabsBar tabs={filter.tabs} label={filter.label} />
      </Tabs>
    )}
  </div>
);
