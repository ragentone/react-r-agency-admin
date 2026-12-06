import { Tabs } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { useShopRequests } from '../hooks/use.shop.requests';
import { SHOP_REQUEST_STATUSES, type ShopRequestFilter } from '../request.types';
import { ShopRequestDrawer } from './ShopRequestDrawer';
import { ShopRequestNotify } from './ShopRequestNotify';
import { ShopRequestTable } from './ShopRequestTable';

const FILTERS: ShopRequestFilter[] = ['all', ...SHOP_REQUEST_STATUSES];

/** Inbox: status tabs, table of requests, a tap opens the drawer. */
export const ShopRequestArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const [filter, setFilter] = useState<ShopRequestFilter>('new');
  const [edit, setEdit] = useState<{ id: string | null; open: boolean }>({
    id: null,
    open: false,
  });
  const { rows, error, reload } = useShopRequests(filter);

  return (
    <AdminPage slot="admin-shop-requests">
      <Tabs
        value={filter}
        onValueChange={value => setFilter(value as ShopRequestFilter)}
        className="flex flex-col gap-4"
      >
        <AdminTabsBar
          label={t('requests.filterLabel')}
          fill={true}
          tabs={FILTERS.map(value => ({ value, label: t(`requests.filter.${value}`) }))}
        />
        {rows && (
          <p className="text-body text-muted-foreground tabular-nums">
            {t('requests.count', { count: rows.length })}
          </p>
        )}
        <ShopRequestTable
          rows={rows}
          error={error}
          reload={reload}
          onOpen={id => setEdit({ id, open: true })}
        />
      </Tabs>
      <ShopRequestNotify />
      <ShopRequestDrawer
        key={edit.id ?? ''}
        id={edit.id}
        open={edit.open}
        onOpenChange={open => setEdit(previous => ({ ...previous, open }))}
        onChanged={reload}
      />
    </AdminPage>
  );
};
