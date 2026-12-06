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
import type { IShopRequestRow } from '../request.types';
import { ShopLoadState } from './ShopLoadState';

const COLUMNS = ['request', 'created', 'wishDate', 'items', 'status'];

/** Inbox as a data table. A tap on a row (or its name) opens the request in the drawer. */
export const ShopRequestTable: React.FC<{
  rows: IShopRequestRow[] | null;
  error: string | null;
  reload: () => void;
  onOpen: (id: string) => void;
}> = ({ rows, error, reload, onOpen }) => {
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
            <EmptyTitle>{t('requests.emptyTitle')}</EmptyTitle>
            <EmptyDescription>{t('requests.emptyText')}</EmptyDescription>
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
                  {t(`requests.columns.${column}`)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(request => (
              <TableRow
                key={request.id}
                className="cursor-pointer border-border/50"
                onClick={() => onOpen(request.id)}
              >
                <TableCell className="px-4">
                  {/* Plain button: keyboard activation bubbles up to the row's click handler. */}
                  <button type="button" className="text-left">
                    <span className="block font-bold">{request.customer || request.number}</span>
                    <span className="block text-caption text-muted-foreground tabular-nums">
                      {request.number}
                    </span>
                  </button>
                </TableCell>
                <TableCell className="px-4 whitespace-nowrap tabular-nums">
                  {new Date(request.createdAt).toLocaleString(i18n.language, {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  })}
                </TableCell>
                <TableCell className="px-4 whitespace-nowrap tabular-nums">
                  {request.wishDate
                    ? new Date(`${request.wishDate}T00:00:00`).toLocaleDateString(i18n.language)
                    : '–'}
                </TableCell>
                <TableCell className="px-4 tabular-nums">{request.count}</TableCell>
                <TableCell className="px-4">
                  <Badge variant={request.status === 'new' ? 'default' : 'secondary'}>
                    {t(`requests.status.${request.status}`)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminPanel>
  );
};
