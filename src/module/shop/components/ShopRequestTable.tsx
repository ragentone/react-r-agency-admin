import { AdminDataTable, type IAdminColumn } from '@ui/admin-kit';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopRequestRow } from '../request.types';

/** Inbox as a data table (cards on phones). A tap on a row opens the request in the drawer. */
export const ShopRequestTable: React.FC<{
  rows: IShopRequestRow[] | null;
  error: string | null;
  reload: () => void;
  onOpen: (id: string) => void;
}> = ({ rows, error, reload, onOpen }) => {
  const { t, i18n } = useTranslation('shop');

  const columns: IAdminColumn<IShopRequestRow>[] = [
    {
      id: 'request',
      header: t('requests.columns.request'),
      cell: request => (
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-bold">{request.customer || request.number}</span>
          <span className="text-caption text-muted-foreground tabular-nums">{request.number}</span>
        </div>
      ),
    },
    {
      id: 'created',
      header: t('requests.columns.created'),
      cell: request => (
        <span className="whitespace-nowrap tabular-nums">
          {new Date(request.createdAt).toLocaleString(i18n.language, {
            dateStyle: 'short',
            timeStyle: 'short',
          })}
        </span>
      ),
    },
    {
      id: 'wishDate',
      header: t('requests.columns.wishDate'),
      hideBelow: 'lg',
      cell: request =>
        request.wishDate
          ? new Date(`${request.wishDate}T00:00:00`).toLocaleDateString(i18n.language)
          : '–',
    },
    {
      id: 'items',
      header: t('requests.columns.items'),
      hideBelow: 'lg',
      cell: request => <span className="tabular-nums">{request.count}</span>,
    },
    {
      id: 'status',
      header: t('requests.columns.status'),
      cell: request => (
        <Badge variant={request.status === 'new' ? 'default' : 'secondary'}>
          {t(`requests.status.${request.status}`)}
        </Badge>
      ),
    },
  ];

  return (
    <AdminDataTable
      rows={rows}
      columns={columns}
      rowKey={request => request.id}
      rowLabel={request => request.customer || request.number}
      onOpen={request => onOpen(request.id)}
      error={error ? t(error) : null}
      onRetry={reload}
      empty={{ title: t('requests.emptyTitle'), text: t('requests.emptyText') }}
    />
  );
};
