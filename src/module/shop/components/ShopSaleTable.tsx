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
import type { IShopSaleRow } from '../sale.types';
import { ShopLoadState } from './ShopLoadState';
import { type IShopSort, ShopSortHead } from './ShopSortHead';

const SORTABLE = ['date', 'total', 'status'];
const COLUMNS = ['order', 'date', 'items', 'total', 'kind', 'status', 'payment', 'delivery'];

/** Shop orders as a read-only table. A tap on a row opens the details, where the states change. */
export const ShopSaleTable: React.FC<{
  rows: IShopSaleRow[] | null;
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
                <EmptyTitle>{t('sales.emptyTitle')}</EmptyTitle>
                <EmptyDescription>{t('sales.emptyText')}</EmptyDescription>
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
                      label={t(`sales.columns.${column}`)}
                      column={column}
                      sort={sort}
                      onSort={onSort}
                    />
                  ) : (
                    t(`sales.columns.${column}`)
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(sale => (
              <TableRow
                key={sale.id}
                className="cursor-pointer border-border/50"
                onClick={() => onOpen(sale.id)}
              >
                <TableCell className="px-4">
                  {/* Plain button: keyboard activation bubbles up to the row's click handler. */}
                  <button type="button" className="text-left">
                    <span className="block font-bold">{sale.name || sale.number}</span>
                    <span className="block text-caption text-muted-foreground tabular-nums">
                      {sale.number}
                    </span>
                    {sale.company && (
                      <span className="block text-caption text-muted-foreground">
                        {sale.company}
                        {sale.vatId ? ` · ${t('sales.vatIdLabel')} ${sale.vatId}` : ''}
                      </span>
                    )}
                  </button>
                </TableCell>
                <TableCell className="px-4 tabular-nums">
                  {new Date(sale.createdAt).toLocaleDateString(i18n.language)}
                </TableCell>
                <TableCell className="px-4">
                  <ul className="flex flex-col gap-0.5 text-caption text-muted-foreground">
                    {sale.lines.map((line, index) => (
                      <li key={`${line.title}-${index}`}>
                        {line.quantity} × {line.title}
                        {line.variantLabel ? ` (${line.variantLabel})` : ''}
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell className="px-4 whitespace-nowrap tabular-nums">
                  {(sale.total / 100).toLocaleString(i18n.language, {
                    style: 'currency',
                    currency: 'EUR',
                  })}
                  {sale.taxTotal > 0 && (
                    <span className="block text-caption text-muted-foreground">
                      {t('sales.taxIncluded', {
                        amount: (sale.taxTotal / 100).toLocaleString(i18n.language, {
                          style: 'currency',
                          currency: 'EUR',
                        }),
                      })}
                    </span>
                  )}
                </TableCell>
                <TableCell className="px-4 whitespace-nowrap">
                  {t(`sales.kind.${sale.paymentKind}`)}
                  {sale.pickup ? ` · ${t('sales.pickup')}` : ''}
                </TableCell>
                <TableCell className="px-4">{t(`sales.status.${sale.status}`)}</TableCell>
                <TableCell className="px-4">{t(`sales.payment.${sale.paymentStatus}`)}</TableCell>
                <TableCell className="px-4">{t(`sales.delivery.${sale.deliveryStatus}`)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPanel>
  );
};
