import { Tabs } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { useDebounced } from '../hooks/use.shop.debounce';
import { type IShopRequestPaging, useShopRequests } from '../hooks/use.shop.requests';
import { SHOP_REQUEST_STATUSES, type ShopRequestFilter } from '../request.types';
import { ShopPagination } from './ShopPagination';
import { ShopSearchInput } from './ShopSearchInput';
import { ShopRequestDrawer } from './ShopRequestDrawer';
import { ShopRequestNotify } from './ShopRequestNotify';
import { ShopRequestTable } from './ShopRequestTable';

const FILTERS: ShopRequestFilter[] = ['all', ...SHOP_REQUEST_STATUSES];

/** Inbox: status tabs, paged table of requests, a tap opens the drawer. */
export const ShopRequestArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const [filter, setFilter] = useState<ShopRequestFilter>('new');
  const [searchText, setSearchText] = useState('');
  const search = useDebounced(searchText);
  const [paging, setPaging] = useState<Omit<IShopRequestPaging, 'search'>>({ page: 1, size: 25 });
  const [edit, setEdit] = useState<{ id: string | null; open: boolean }>({
    id: null,
    open: false,
  });
  const { rows, total, error, reload } = useShopRequests(filter, { ...paging, search });

  return (
    <AdminPage slot="admin-shop-requests">
      <Tabs
        value={filter}
        onValueChange={value => {
          setFilter(value as ShopRequestFilter);
          setPaging(previous => ({ ...previous, page: 1 }));
        }}
        className="flex flex-col gap-4"
      >
        <AdminTabsBar
          label={t('requests.filterLabel')}
          fill={true}
          tabs={FILTERS.map(value => ({ value, label: t(`requests.filter.${value}`) }))}
        />
        <ShopSearchInput
          value={searchText}
          onChange={value => {
            setSearchText(value);
            setPaging(previous => ({ ...previous, page: 1 }));
          }}
        />
        {rows && (
          <p className="text-body text-muted-foreground tabular-nums">
            {t('requests.count', { count: total })}
          </p>
        )}
        <ShopRequestTable
          rows={rows}
          error={error}
          reload={reload}
          onOpen={id => setEdit({ id, open: true })}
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
