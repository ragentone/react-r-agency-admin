import { cn } from '@ui/lib/utils';

import type { IAdminTableRows } from './admin-table.types';
import { rowOpenProps } from './row-open';

/** The list on phones: one card per row built from the column roles. */
export const AdminTableCards = <T,>({
  rows,
  columns,
  rowKey,
  rowLabel,
  onOpen,
}: IAdminTableRows<T>) => {
  const title = columns.find(column => column.role === 'title');
  const subtitle = columns.find(column => column.role === 'subtitle');
  const end = columns.find(column => column.role === 'end');
  const meta = columns.filter(column => column.role === 'meta');

  return (
    <ul className="divide-y divide-border/50">
      {rows.map(row => (
        <li
          key={rowKey(row)}
          className={cn(
            'flex items-start gap-3 px-4 py-3',
            onOpen &&
              'cursor-pointer active:bg-muted focus-visible:bg-muted focus-visible:outline-none'
          )}
          {...rowOpenProps(rowLabel(row), onOpen && (() => onOpen(row)))}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {title && <div className="min-w-0 font-bold">{title.cell(row)}</div>}
            {subtitle && (
              <div className="truncate text-caption text-muted-foreground">
                {subtitle.cell(row)}
              </div>
            )}
            {meta.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-caption text-muted-foreground">
                {meta.map(column => (
                  <span key={column.id}>{column.cell(row)}</span>
                ))}
              </div>
            )}
          </div>
          {end && <div className="shrink-0 text-right tabular-nums">{end.cell(row)}</div>}
        </li>
      ))}
    </ul>
  );
};
