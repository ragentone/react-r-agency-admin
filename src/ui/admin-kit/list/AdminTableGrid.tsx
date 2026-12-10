import { cn } from '@ui/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';

import type { IAdminColumn, IAdminTableRows } from './admin-table.types';
import { rowOpenProps } from './row-open';

const HIDE = { lg: 'hidden lg:table-cell', xl: 'hidden xl:table-cell' } as const;

const cellClass = <T,>(column: IAdminColumn<T>) =>
  cn(
    column.align === 'right' && 'text-right tabular-nums',
    column.hideBelow && HIDE[column.hideBelow]
  );

/** The table on every screen size. The first column grows, the others take what they need. */
export const AdminTableGrid = <T,>({
  rows,
  columns,
  rowKey,
  rowLabel,
  onOpen,
}: IAdminTableRows<T>) => (
  <Table>
    <TableHeader>
      <TableRow>
        {columns.map(column => (
          <TableHead key={column.id} className={cellClass(column)}>
            {column.header}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(row => (
        <TableRow
          key={rowKey(row)}
          className={cn(
            onOpen &&
              'cursor-pointer hover:bg-muted focus-visible:bg-muted focus-visible:outline-none'
          )}
          {...rowOpenProps(rowLabel(row), onOpen && (() => onOpen(row)))}
        >
          {columns.map((column, index) => (
            <TableCell
              key={column.id}
              className={cn(cellClass(column), index === 0 && 'w-full max-w-0')}
            >
              {column.cell(row)}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
