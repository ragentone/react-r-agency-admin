import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IShopShipping, ShopPaymentKind } from '../checkout.types';
import type { IShopResult } from '../types';

export interface IShippingValues {
  name: string;
  description: string;
  price: string;
  freeFrom: string;
  deliveryTime: string;
  pickup: boolean;
  kinds: ShopPaymentKind[];
  active: boolean;
}

/** "12,5" → 1250 cents. Null for an empty field, NaN for text that is no number. */
export const toCents = (text: string): number | null => {
  const clean = text.trim();
  if (!clean) return null;
  return Math.round(Number(clean.replace(',', '.')) * 100);
};

const toText = (cents: number | null) =>
  cents === null ? '' : (cents / 100).toFixed(2).replace('.', ',');

/** Form of the shipping drawer. Position is sent back unchanged, so the order is kept. */
export const useShippingForm = (
  shipping: IShopShipping | null,
  nextPosition: number,
  save: (id: string | null, values: Record<string, unknown>) => Promise<IShopResult<unknown>>,
  close: () => void
) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState<IShippingValues>({
    name: shipping?.name ?? '',
    description: shipping?.description ?? '',
    price: toText(shipping?.priceCents ?? 0),
    freeFrom: toText(shipping?.freeFromCents ?? null),
    deliveryTime: shipping?.deliveryTime ?? '',
    pickup: shipping?.pickup ?? false,
    kinds: shipping?.paymentKinds ?? ['transfer'],
    active: shipping?.active ?? false,
  });
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof IShippingValues>(key: K, value: IShippingValues[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setInvalid(previous => (previous?.field === key ? null : previous));
  };

  // Cash only with pickup: switching pickup off drops cash.
  const setPickup = (pickup: boolean) =>
    setValues(previous => ({
      ...previous,
      pickup,
      kinds: pickup ? previous.kinds : previous.kinds.filter(kind => kind !== 'cash'),
    }));

  const setKind = (kind: ShopPaymentKind, on: boolean) =>
    setValues(previous => ({
      ...previous,
      kinds: on
        ? [...previous.kinds.filter(item => item !== kind), kind]
        : previous.kinds.filter(item => item !== kind),
    }));

  const fail = (field: string, error: string) => {
    setInvalid({ field, error });
    toast.error(t(error));
  };

  const submit = async () => {
    const priceCents = toCents(values.price);
    const freeFromCents = toCents(values.freeFrom);
    if (priceCents === null || Number.isNaN(priceCents)) return fail('priceCents', 'error.price_invalid');
    if (freeFromCents !== null && Number.isNaN(freeFromCents)) {
      return fail('freeFromCents', 'error.price_invalid');
    }
    setSaving(true);
    const result = await save(shipping?.id ?? null, {
      name: values.name,
      description: values.description,
      priceCents,
      freeFromCents,
      deliveryTime: values.deliveryTime,
      pickup: values.pickup,
      paymentKinds: values.kinds,
      active: values.active,
      position: shipping?.position ?? nextPosition,
    });
    setSaving(false);
    if (!result.ok) {
      const error = result.error ?? 'error.unknown';
      setInvalid(result.field ? { field: result.field, error } : null);
      toast.error(t(error));
      return;
    }
    toast.success(t('toast.saved'));
    close();
  };

  return {
    values,
    set,
    setPickup,
    setKind,
    saving,
    submit,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
  };
};
