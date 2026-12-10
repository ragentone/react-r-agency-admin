import { AdminDataTable, type IAdminColumn } from '@ui/admin-kit';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCustomerRow } from '../customer.types';

/** Customers as a table (cards on phones). A tap on a row opens the customer in the drawer. */
export const ShopCustomerTable: React.FC<{
  rows: IShopCustomerRow[] | null;
  error: string | null;
  reload: () => void;
  onOpen: (id: string) => void;
}> = ({ rows, error, reload, onOpen }) => {
  const { t, i18n } = useTranslation('shop');

  const columns: IAdminColumn<IShopCustomerRow>[] = [
    {
      id: 'customer',
      header: t('customers.columns.customer'),
      cell: row => (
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
      ),
    },
    {
      id: 'phone',
      header: t('customers.columns.phone'),
      cell: row => row.phone || '–',
      hideBelow: 'lg',
    },
    {
      id: 'last',
      header: t('customers.columns.last'),
      cell: row =>
        row.lastRequestAt ? new Date(row.lastRequestAt).toLocaleDateString(i18n.language) : '–',
    },
    {
      id: 'requests',
      header: t('customers.columns.requests'),
      align: 'right',
      cell: row => <span className="tabular-nums">{row.requestCount}</span>,
    },
  ];

  return (
    <AdminDataTable
      rows={rows}
      columns={columns}
      rowKey={row => row.id}
      rowLabel={row => row.name}
      onOpen={row => onOpen(row.id)}
      error={error ? t(error) : null}
      onRetry={reload}
      empty={{ title: t('customers.empty.title'), text: t('customers.empty.text') }}
    />
  );
};
