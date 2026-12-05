import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopOrders } from '../hooks/use.shop.orders';
import { ShopOfferApi } from '../offer.api';
import { ShopOrderApi } from '../order.api';
import type { ShopOrderStatus } from '../order.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopOrderRow } from './ShopOrderRow';
import { ShopSaleArea } from './ShopSaleArea';

type Change = () => Promise<{ ok: boolean; error?: string | null }>;

/** Orders: status and payment status per order, changed in place. */
export const ShopOrderArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const { rows, error, reload } = useShopOrders();
  const [failed, setFailed] = useState<string | null>(null);

  const change = async (run: Change) => {
    const result = await run();
    setFailed(result.ok ? null : (result.error ?? 'error.unknown'));
    reload();
  };

  return (
    <AdminPage slot="admin-shop-orders">
      <ShopSaleArea />
      <h2 className="px-1 pt-2 text-caption font-bold text-muted-foreground">{t('orders.offersTitle')}</h2>
      {rows && (
        <p className="text-body text-muted-foreground tabular-nums">
          {t('orders.count', { count: rows.length })}
        </p>
      )}
      {failed && (
        <p role="alert" className="text-caption text-destructive">
          {t(failed)}
        </p>
      )}
      <AdminPanel flush={true}>
        {!rows && <ShopLoadState error={error} onRetry={reload} />}
        {rows?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('orders.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('orders.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {rows?.map(order => (
          <ShopOrderRow
            key={order.id}
            order={order}
            onStatus={value =>
              void change(() => ShopOrderApi.setStatus(order.id, value as ShopOrderStatus))
            }
            onPayment={value => void change(() => ShopOfferApi.payment(order.id, value))}
          />
        ))}
      </AdminPanel>
    </AdminPage>
  );
};
