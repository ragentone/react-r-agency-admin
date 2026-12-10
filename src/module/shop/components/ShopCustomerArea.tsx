import { AdminPager, AdminToolbar, useAdminList } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useShopCustomers } from '../hooks/use.shop.customers';
import { ShopCustomerDrawer } from './ShopCustomerDrawer';
import { ShopCustomerTable } from './ShopCustomerTable';

/** Customer list: search by number, name or e-mail, paged table, a tap opens the drawer. */
export const ShopCustomerArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const list = useAdminList();
  const { rows, total, error, reload } = useShopCustomers(list.query);

  return (
    <>
      <AdminToolbar
        query={list.searchProps.value}
        onQuery={list.searchProps.onChange}
        searchPlaceholder={t('orders.search.placeholder')}
      />
      {rows && (
        <p className="text-body text-muted-foreground tabular-nums">
          {t('customers.count', { count: total })}
        </p>
      )}
      <ShopCustomerTable rows={rows} error={error} reload={reload} onOpen={list.open} />
      {rows && <AdminPager {...list.pagerProps(total)} />}
      <ShopCustomerDrawer key={list.drawerKey} {...list.drawerProps} onChanged={reload} />
    </>
  );
};
