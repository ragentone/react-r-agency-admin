import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { type IShopCustomerPaging, useShopCustomers } from '../hooks/use.shop.customers';
import { useDebounced } from '../hooks/use.shop.debounce';
import { ShopCustomerDrawer } from './ShopCustomerDrawer';
import { ShopCustomerTable } from './ShopCustomerTable';
import { ShopPagination } from './ShopPagination';
import { ShopSearchInput } from './ShopSearchInput';

/** Customer list: search by number, name or e-mail, paged table, a tap opens the drawer. */
export const ShopCustomerArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const [searchText, setSearchText] = useState('');
  const search = useDebounced(searchText);
  const [paging, setPaging] = useState<Omit<IShopCustomerPaging, 'search'>>({ page: 1, size: 25 });
  const [open, setOpen] = useState<{ id: string | null; open: boolean }>({ id: null, open: false });
  const { rows, total, error, reload } = useShopCustomers({ ...paging, search });

  return (
    <>
      <AdminPage slot="admin-shop-customers">
        <div className="flex">
          <ShopSearchInput
            value={searchText}
            onChange={value => {
              setSearchText(value);
              setPaging(previous => ({ ...previous, page: 1 }));
            }}
          />
        </div>
        {rows && (
          <p className="text-body text-muted-foreground tabular-nums">
            {t('customers.count', { count: total })}
          </p>
        )}
        <ShopCustomerTable
          rows={rows}
          error={error}
          reload={reload}
          onOpen={id => setOpen({ id, open: true })}
        />
        {rows && (
          <ShopPagination
            page={paging.page}
            size={paging.size}
            total={total}
            onPage={page => setPaging(previous => ({ ...previous, page }))}
            onSize={size => setPaging({ page: 1, size })}
          />
        )}
      </AdminPage>
      <ShopCustomerDrawer
        key={open.id ?? ''}
        id={open.id}
        open={open.open}
        onOpenChange={value => setOpen(previous => ({ ...previous, open: value }))}
        onChanged={reload}
      />
    </>
  );
};
