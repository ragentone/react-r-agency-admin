import { AppDrawer } from '@ui/patterns/drawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui/shad-cn/components/tabs.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopCustomerApi } from '../customer.api';
import type { IShopCustomerDetail } from '../customer.types';
import { ShopCustomerOrders } from './ShopCustomerOrders';
import { ShopCustomerProfile } from './ShopCustomerProfile';
import { ShopCustomerRequests } from './ShopCustomerRequests';
import { ShopLoadState } from './ShopLoadState';

/** Customer record in tabs: profile (editable), orders and requests. */
export const ShopCustomerDrawer: React.FC<{
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ id, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [detail, setDetail] = useState<IShopCustomerDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    void ShopCustomerApi.get(id).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setDetail(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [id, tick]);

  const retry = () => {
    setError(null);
    setTick(value => value + 1);
  };

  const saved = () => {
    setTick(value => value + 1);
    onChanged();
  };

  return (
    <AppDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={detail?.name ?? t('customers.title')}
      description={detail?.number}
      direction="right"
      contentProps={{ style: { '--drawer-content-width': 'min(88dvw, 36rem)' } as React.CSSProperties }}
      hideFooter
    >
      {!detail ? (
        <ShopLoadState error={error} onRetry={retry} />
      ) : (
        <Tabs defaultValue="profile" className="flex flex-col gap-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">{t('customers.tabs.profile')}</TabsTrigger>
            <TabsTrigger value="orders" className="truncate">
              {t('customers.orders.title', { count: detail.orders.length })}
            </TabsTrigger>
            <TabsTrigger value="requests" className="truncate">
              {t('customers.requests.title', { count: detail.requests.length })}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="mt-0">
            <ShopCustomerProfile detail={detail} onSaved={saved} />
          </TabsContent>
          <TabsContent value="orders" className="mt-0">
            <ShopCustomerOrders orders={detail.orders} />
          </TabsContent>
          <TabsContent value="requests" className="mt-0">
            <ShopCustomerRequests requests={detail.requests} />
          </TabsContent>
        </Tabs>
      )}
    </AppDrawer>
  );
};
