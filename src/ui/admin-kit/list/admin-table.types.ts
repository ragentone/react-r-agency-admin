import type React from 'react';

/** Where a column shows on a phone card; columns without a role are table-only. */
export type AdminColumnRole = 'title' | 'subtitle' | 'meta' | 'end';

export interface IAdminColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  role?: AdminColumnRole;
  align?: 'right';
  /** Table only: hide the column below this breakpoint (the table starts at `md`). */
  hideBelow?: 'lg' | 'xl';
}

export interface IAdminTableRows<T> {
  rows: T[];
  columns: IAdminColumn<T>[];
  rowKey: (row: T) => string;
  /** Accessible name of a row (e.g. the customer name). */
  rowLabel: (row: T) => string;
  onOpen?: (row: T) => void;
}
