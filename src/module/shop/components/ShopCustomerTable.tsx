import { Badge } from '@ui/shad-cn/components/badge.tsx';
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
import type { IShopCustomerRow } from '../customer.types';
import { ShopLoadState } from './ShopLoadState';

/** Customers as a table. A tap on a row opens the customer in the drawer. */
export const ShopCustomerTable: React.FC<{
  rows: IShopCustomerRow[] | null;
  error: string | null;
  reload: () => void;
  onOpen: (id: string) => void;
}> = ({ rows, error, reload, onOpen }) => {
  const { t, i18n } = useTranslation('shop');

  if (!rows) return <ShopLoadState error={error} onRetry={reload} />;
  if (!rows.length) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{t('customers.empty.title')}</EmptyTitle>
          <EmptyDescription>{t('customers.empty.text')}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <AdminPanel>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('customers.columns.customer')}</TableHead>
            <TableHead className="hidden md:table-cell">{t('customers.columns.phone')}</TableHead>
            <TableHead className="text-right">{t('customers.columns.requests')}</TableHead>
            <TableHead className="hidden sm:table-cell">{t('customers.columns.last')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(row => (
            <TableRow
              key={row.id}
              tabIndex={0}
              aria-label={row.name}
              className="cursor-pointer hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
              onClick={() => onOpen(row.id)}
              onKeyDown={event => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                onOpen(row.id);
              }}
            >
              <TableCell className="max-w-0 w-full">
                <div className="flex min-w-0 flex-col">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-bold">{row.name}</span>
                    {row.account && (
                      <Badge variant="outline" className="shrink-0 border-border/50">
                        {t('customers.account')}
                      </Badge>
                    )}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {row.number} · {row.email}
                  </span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">{row.phone || '–'}</TableCell>
              <TableCell className="text-right tabular-nums">{row.requestCount}</TableCell>
              <TableCell className="hidden tabular-nums sm:table-cell">
                {row.lastRequestAt
                  ? new Date(row.lastRequestAt).toLocaleDateString(i18n.language)
                  : '–'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </AdminPanel>
  );
};
