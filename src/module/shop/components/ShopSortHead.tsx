import { Button } from '@ui/shad-cn/components/button.tsx';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import React from 'react';

export type ShopSortDir = 'asc' | 'desc';
export interface IShopSort {
  by: string;
  dir: ShopSortDir;
}

/** Sorting per column: a new column starts ascending, the same column flips the direction. */
export const nextSort = (current: IShopSort, column: string): IShopSort =>
  current.by === column
    ? { by: column, dir: current.dir === 'asc' ? 'desc' : 'asc' }
    : { by: column, dir: 'asc' };

/** Column header that sorts the table (server-side). */
export const ShopSortHead: React.FC<{
  label: string;
  column: string;
  sort: IShopSort;
  onSort: (column: string) => void;
}> = ({ label, column, sort, onSort }) => {
  const active = sort.by === column;
  const Icon = !active ? ArrowUpDown : sort.dir === 'asc' ? ArrowUp : ArrowDown;
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="-ml-3 font-bold"
      aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
      onClick={() => onSort(column)}
    >
      {label}
      <Icon className="size-3.5 opacity-60" />
    </Button>
  );
};
