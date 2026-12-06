import { AppFormDrawer } from '@ui/patterns/drawer';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { type IShopPayment, SHOP_CHECKOUT_LIMITS } from '../checkout.types';
import type { ShopCheckout } from '../hooks/use.shop.checkout';
import { ShopField } from './ShopField';
import { ShopSwitchRow } from './ShopSwitchRow';
import { ShopTextarea } from './ShopTextarea';

/** Edit a payment kind: text and switch only, the kind itself is fixed. */
export const ShopPaymentDrawer: React.FC<{
  checkout: ShopCheckout;
  payment: IShopPayment;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ checkout, payment, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState({
    name: payment.name,
    description: payment.description,
    active: payment.active,
  });
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setError(previous => (previous?.field === key ? null : previous));
  };

  const submit = async () => {
    setSaving(true);
    const result = await checkout.savePayment(payment.id, {
      ...values,
      position: payment.position,
    });
    setSaving(false);
    if (!result.ok) {
      const message = t(result.error ?? 'error.unknown');
      setError(result.field ? { field: result.field, message } : null);
      toast.error(message);
      return;
    }
    toast.success(t('toast.saved'));
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('checkout.paymentEdit')}
      size="auto"
      busy={saving}
      submitLabel={t('save')}
      submitDisabled={!values.name.trim()}
      onSubmit={() => void submit()}
    >
      <div className="flex flex-col gap-5">
        <ShopField
          id="payment-name"
          label={t('checkout.name')}
          value={values.name}
          maxLength={SHOP_CHECKOUT_LIMITS.name}
          error={error?.field === 'name' ? error.message : null}
          onChange={value => set('name', value)}
        />
        <ShopTextarea
          id="payment-description"
          label={t('checkout.description')}
          hint={t('checkout.paymentHint')}
          value={values.description}
          maxLength={SHOP_CHECKOUT_LIMITS.text}
          error={error?.field === 'description' ? error.message : null}
          onChange={value => set('description', value)}
        />
        <ShopSwitchRow
          label={t('checkout.active')}
          checked={values.active}
          onChange={value => set('active', value)}
        />
      </div>
    </AppFormDrawer>
  );
};
