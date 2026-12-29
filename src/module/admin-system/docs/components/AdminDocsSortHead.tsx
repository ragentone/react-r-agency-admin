import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { TableHead } from '@ui/shad-cn/components/table.tsx';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import React from 'react';

import type { DocSortKey, IDocSort } from '../hooks/use.docs.table';

/** Column header that sorts the table; stays on top while the rows scroll. */
export const AdminDocsSortHead: React.FC<{
  column: DocSortKey;
  label: string;
  sort: IDocSort;
  onSort: (column: DocSortKey) => void;
  className?: string;
}> = ({ column, label, sort, onSort, className }) => {
  const active = sort.key === column;
  const Icon = !active ? ArrowUpDown : sort.desc ? ArrowDown : ArrowUp;
  return (
    <TableHead
      aria-sort={active ? (sort.desc ? 'descending' : 'ascending') : 'none'}
      className={cn('sticky top-0 z-10 border-b border-border/50 bg-card px-2', className)}
    >
      <Button
        variant="ghost"
        className={cn('h-9 gap-1 px-2 font-medium', active && 'text-foreground')}
        onClick={() => onSort(column)}
      >
        {label}
        <Icon aria-hidden="true" className={cn('size-4', !active && 'opacity-40')} />
      </Button>
    </TableHead>
  );
};
