import { Button } from '@ui/shad-cn/components/button.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopRequests } from '../hooks/use.shop.requests';
import { SHOP_REQUEST_STATUSES, type ShopRequestFilter } from '../request.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopRequestDrawer } from './ShopRequestDrawer';
import { ShopRequestNotify } from './ShopRequestNotify';
import { ShopRequestRow } from './ShopRequestRow';

const FILTERS: ShopRequestFilter[] = ['all', ...SHOP_REQUEST_STATUSES];

/** Inbox: status filter, list of requests, a tap opens the drawer. */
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
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('requests.filterLabel')}>
        {FILTERS.map(value => (
          <Button
            key={value}
            type="button"
            size="xl"
            variant={filter === value ? 'default' : 'outline'}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {t(`requests.filter.${value}`)}
          </Button>
        ))}
      </div>
      {rows && (
        <p className="text-body text-muted-foreground tabular-nums">
          {t('requests.count', { count: rows.length })}
        </p>
      )}
      <AdminPanel flush={true}>
        {!rows && <ShopLoadState error={error} onRetry={reload} />}
        {rows?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('requests.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('requests.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {rows?.map(request => (
          <ShopRequestRow
            key={request.id}
            request={request}
            onOpen={() => setEdit({ id: request.id, open: true })}
          />
        ))}
      </AdminPanel>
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
