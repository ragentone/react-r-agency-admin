import { useCallback, useEffect, useState } from 'react';

import { ShopCheckoutApi } from '../checkout.api';
import type { IShopCheckoutSetup } from '../checkout.types';

type Values = Record<string, unknown>;

/** Payment and shipping setup. A save replaces the list with the answer of the server. */
export const useShopCheckout = () => {
  const [setup, setSetup] = useState<IShopCheckoutSetup | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopCheckoutApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setSetup(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const savePayment = useCallback(async (id: string, values: Values) => {
    const result = await ShopCheckoutApi.savePayment(id, values);
    if (result.ok && result.data) setSetup(result.data);
    return result;
  }, []);

  const saveShipping = useCallback(async (id: string | null, values: Values) => {
    const result = await ShopCheckoutApi.saveShipping(id, values);
    if (result.ok && result.data) setSetup(result.data);
    return result;
  }, []);

  return { setup, error, reload, savePayment, saveShipping };
};

export type ShopCheckout = ReturnType<typeof useShopCheckout>;
