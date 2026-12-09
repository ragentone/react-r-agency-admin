import { cn } from '@ui/lib/utils';
import React from 'react';

export interface IAdminKeyValueItem {
  label: string;
  value: React.ReactNode;
}

/** Label/value rows with thin lines: stacked on phones, two columns from `sm`. */
export const AdminKeyValue: React.FC<{
  items: IAdminKeyValueItem[];
  className?: string;
}> = ({ items, className }) => (
  <dl className={cn('divide-y divide-border/50 rounded-xl border border-border/50', className)}>
    {items.map(item => (
      <div
        key={item.label}
        className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
      >
        <dt className="text-caption text-muted-foreground sm:w-40 sm:shrink-0">{item.label}</dt>
        <dd className="min-w-0 break-words text-body">{item.value}</dd>
      </div>
    ))}
  </dl>
);
