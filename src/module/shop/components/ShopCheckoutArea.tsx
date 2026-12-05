import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopPayment, IShopShipping } from '../checkout.types';
import { useShopCheckout } from '../hooks/use.shop.checkout';
import { ShopLoadState } from './ShopLoadState';
import { ShopPaymentDrawer } from './ShopPaymentDrawer';
import { ShopRow } from './ShopRow';
import { ShopShippingDrawer } from './ShopShippingDrawer';
import { ShopSmartBar } from './ShopSmartBar';

const money = (cents: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(cents / 100);

type Edit<T> = { item: T | null; open: boolean; key: number };

/** Payment kinds and shipping methods; the customer checkout reads the same setup later. */
export const ShopCheckoutArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const checkout = useShopCheckout();
  const { setup, error, reload } = checkout;
  const [payment, setPayment] = useState<Edit<IShopPayment>>({ item: null, open: false, key: 0 });
  const [shipping, setShipping] = useState<Edit<IShopShipping>>({
    item: null,
    open: false,
    key: 0,
  });

  const kindLabel = (kind: string) => t(`checkout.kind.${kind}`);
  const shippingValue = (row: IShopShipping) => {
    const price = row.priceCents === 0 ? t('checkout.free') : money(row.priceCents);
    const limit =
      row.freeFromCents === null ? '' : ` · ${t('checkout.freeFromValue', { value: money(row.freeFromCents) })}`;
    return `${price}${limit}`;
  };
  const nextPosition = (setup?.shippings.length ?? 0) * 10 + 10;

  return (
    <AdminPage slot="admin-shop-checkout">
      {!setup && <ShopLoadState error={error} onRetry={reload} />}
      {setup && (
        <>
          <h2 className="px-1 text-caption font-bold text-muted-foreground">
            {t('checkout.payments')}
          </h2>
          <AdminPanel flush={true}>
            {setup.payments.map(row => (
              <ShopRow
                key={row.id}
                title={row.name}
                value={row.description || kindLabel(row.kind)}
                badge={
                  !row.active && <Badge variant="secondary">{t('checkout.inactive')}</Badge>
                }
                onClick={() =>
                  setPayment(previous => ({ item: row, open: true, key: previous.key + 1 }))
                }
              />
            ))}
          </AdminPanel>

          <h2 className="px-1 pt-2 text-caption font-bold text-muted-foreground">
            {t('checkout.shippings')}
          </h2>
          <ShopSmartBar
            info={t('checkout.count', { count: setup.shippings.length })}
            action={t('checkout.shippingAdd')}
            onAction={() =>
              setShipping(previous => ({ item: null, open: true, key: previous.key + 1 }))
            }
          />
          <AdminPanel flush={true}>
            {setup.shippings.map(row => (
              <ShopRow
                key={row.id}
                title={row.name}
                value={`${shippingValue(row)} · ${row.paymentKinds.map(kindLabel).join(', ')}`}
                badge={
                  !row.active && <Badge variant="secondary">{t('checkout.inactive')}</Badge>
                }
                onClick={() =>
                  setShipping(previous => ({ item: row, open: true, key: previous.key + 1 }))
                }
              />
            ))}
          </AdminPanel>
        </>
      )}

      {payment.item && (
        <ShopPaymentDrawer
          key={payment.key}
          checkout={checkout}
          payment={payment.item}
          open={payment.open}
          onOpenChange={open => setPayment(previous => ({ ...previous, open }))}
        />
      )}
      <ShopShippingDrawer
        key={shipping.key}
        checkout={checkout}
        shipping={shipping.item}
        nextPosition={nextPosition}
        open={shipping.open}
        onOpenChange={open => setShipping(previous => ({ ...previous, open }))}
      />
    </AdminPage>
  );
};
