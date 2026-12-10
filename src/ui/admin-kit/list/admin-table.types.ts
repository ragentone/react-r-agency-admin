import type React from 'react';

export interface IAdminColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  align?: 'right';
  /** Hide the column below this breakpoint (the table scrolls sideways on narrow screens). */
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
