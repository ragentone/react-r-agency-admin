import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopOrderRow } from '../order.types';
import { ShopLoadState } from './ShopLoadState';
import { type IShopSort, ShopSortHead } from './ShopSortHead';

const SORTABLE = ['order', 'total', 'status'];
const COLUMNS = ['order', 'offer', 'total', 'status', 'payment'];

/** Accepted offers as a read-only table. A tap on a row opens the details, where the states change. */
export const ShopOrderTable: React.FC<{
  rows: IShopOrderRow[] | null;
  error: string | null;
  reload: () => void;
  onOpen: (id: string) => void;
  /** A filter is active: the empty state says so. */
  filtered: boolean;
  sort: IShopSort;
  onSort: (column: string) => void;
}> = ({ rows, error, reload, onOpen, filtered, sort, onSort }) => {
  const { t, i18n } = useTranslation('shop');

  if (!rows) {
    return (
      <AdminPanel flush={true}>
        <ShopLoadState error={error} onRetry={reload} />
      </AdminPanel>
    );
  }
  if (rows.length === 0) {
    return (
      <AdminPanel flush={true}>
        <Empty className="border-0">
          <EmptyHeader>
            {filtered ? (
              <EmptyTitle>{t('orders.filterEmpty')}</EmptyTitle>
            ) : (
              <>
                <EmptyTitle>{t('orders.emptyTitle')}</EmptyTitle>
                <EmptyDescription>{t('orders.emptyText')}</EmptyDescription>
              </>
            )}
          </EmptyHeader>
        </Empty>
      </AdminPanel>
    );
  }

  return (
    <AdminPanel flush={true}>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50">
              {COLUMNS.map(column => (
                <TableHead key={column} className="px-4">
                  {SORTABLE.includes(column) ? (
                    <ShopSortHead
                      label={t(`orders.columns.${column}`)}
                      column={column}
                      sort={sort}
                      onSort={onSort}
                    />
                  ) : (
                    t(`orders.columns.${column}`)
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(order => (
              <TableRow
                key={order.id}
                className="cursor-pointer border-border/50"
                onClick={() => onOpen(order.id)}
              >
                <TableCell className="px-4">
                  {/* Plain button: keyboard activation bubbles up to the row's click handler. */}
                  <button type="button" className="text-left">
                    <span className="block font-bold">{order.customerName || order.number}</span>
                    <span className="block text-caption text-muted-foreground tabular-nums">
                      {order.number}
                    </span>
                  </button>
                </TableCell>
                <TableCell className="px-4 tabular-nums">{order.requestNumber}</TableCell>
                <TableCell className="px-4 whitespace-nowrap tabular-nums">
                  {(order.total / 100).toLocaleString(i18n.language, {
                    style: 'currency',
                    currency: 'EUR',
                  })}
                </TableCell>
                <TableCell className="px-4">{t(`orders.status.${order.status}`)}</TableCell>
                <TableCell className="px-4">{t(`offer.payment.${order.paymentStatus}`)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPanel>
  );
};
