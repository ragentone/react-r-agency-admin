import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IShopShipping, SHOP_CHECKOUT_LIMITS, SHOP_PAYMENT_KINDS } from '../checkout.types';
import { useShippingForm } from '../hooks/use.shipping.form';
import type { ShopCheckout } from '../hooks/use.shop.checkout';
import { ShopField } from './ShopField';
import { ShopPriceField } from './ShopPriceField';
import { ShopSwitchRow } from './ShopSwitchRow';
import { ShopTextarea } from './ShopTextarea';

/** Create (`shipping` = null) or change a shipping method. Remount (`key`) for a fresh form. */
export const ShopShippingDrawer: React.FC<{
  checkout: ShopCheckout;
  shipping: IShopShipping | null;
  nextPosition: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ checkout, shipping, nextPosition, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useShippingForm(shipping, nextPosition, checkout.saveShipping, () =>
    onOpenChange(false)
  );
  const { values } = form;

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(shipping ? 'checkout.shippingEdit' : 'checkout.shippingAdd')}
      size="auto"
      busy={form.saving}
      submitLabel={t('save')}
      submitDisabled={!values.name.trim()}
      onSubmit={() => void form.submit()}
    >
      <div className="flex flex-col gap-5">
        <ShopField
          id="shipping-name"
          label={t('checkout.name')}
          value={values.name}
          maxLength={SHOP_CHECKOUT_LIMITS.name}
          error={form.errorOf('name')}
          onChange={value => form.set('name', value)}
        />
        <ShopTextarea
          id="shipping-description"
          label={t('checkout.description')}
          value={values.description}
          maxLength={SHOP_CHECKOUT_LIMITS.text}
          error={form.errorOf('description')}
          onChange={value => form.set('description', value)}
        />
        <ShopPriceField
          id="shipping-price"
          label={t('checkout.price')}
          value={values.price}
          error={form.errorOf('priceCents')}
          onChange={value => form.set('price', value)}
        />
        <ShopPriceField
          id="shipping-free-from"
          label={t('checkout.freeFrom')}
          hint={t('checkout.freeFromHint')}
          value={values.freeFrom}
          error={form.errorOf('freeFromCents')}
          onChange={value => form.set('freeFrom', value)}
        />
        <ShopField
          id="shipping-delivery"
          label={t('checkout.deliveryTime')}
          value={values.deliveryTime}
          maxLength={SHOP_CHECKOUT_LIMITS.text}
          error={form.errorOf('deliveryTime')}
          onChange={value => form.set('deliveryTime', value)}
        />
        <ShopSwitchRow
          label={t('checkout.pickup')}
          hint={t('checkout.pickupHint')}
          checked={values.pickup}
          onChange={form.setPickup}
        />
        <div className="flex flex-col">
          <span className="text-body font-bold">{t('checkout.paymentKinds')}</span>
          {SHOP_PAYMENT_KINDS.map(kind => {
            const cashLocked = kind === 'cash' && !values.pickup;
            return (
              <ShopSwitchRow
                key={kind}
                label={t(`checkout.kind.${kind}`)}
                hint={cashLocked ? t('checkout.cashNeedsPickup') : undefined}
                checked={values.kinds.includes(kind)}
                disabled={cashLocked}
                error={form.errorOf('paymentKinds')}
                onChange={on => form.setKind(kind, on)}
              />
            );
          })}
        </div>
        <ShopSwitchRow
          label={t('checkout.active')}
          hint={t('checkout.activeHint')}
          checked={values.active}
          onChange={value => form.set('active', value)}
        />
      </div>
    </AppFormDrawer>
  );
};
