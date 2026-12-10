import { AdminPager, AdminToolbar, useAdminList } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useShopRequests } from '../hooks/use.shop.requests';
import { SHOP_REQUEST_STATUSES, type ShopRequestFilter } from '../request.types';
import { ShopRequestDrawer } from './ShopRequestDrawer';
import { ShopRequestNotify } from './ShopRequestNotify';
import { ShopRequestTable } from './ShopRequestTable';

const FILTERS: ShopRequestFilter[] = ['all', ...SHOP_REQUEST_STATUSES];

/** Inbox: status tabs, paged table of requests, a tap opens the drawer. */
export const ShopRequestArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const [filter, setFilter] = useState<ShopRequestFilter>('new');
  const list = useAdminList();
  const { rows, total, error, reload } = useShopRequests(filter, list.query);

  return (
    <>
      <AdminToolbar
        query={list.searchProps.value}
        onQuery={list.searchProps.onChange}
        searchPlaceholder={t('orders.search.placeholder')}
        filter={{
          label: t('requests.filterLabel'),
          value: filter,
          onChange: value => {
            setFilter(value as ShopRequestFilter);
            list.resetPage();
          },
          tabs: FILTERS.map(value => ({ value, label: t(`requests.filter.${value}`) })),
        }}
      />
      {rows && (
        <p className="text-body text-muted-foreground tabular-nums">
          {t('requests.count', { count: total })}
        </p>
      )}
      <ShopRequestTable rows={rows} error={error} reload={reload} onOpen={list.open} />
      {rows && <AdminPager {...list.pagerProps(total)} />}
      <ShopRequestNotify />
      <ShopRequestDrawer key={list.drawerKey} {...list.drawerProps} onChanged={reload} />
    </>
  );
};
