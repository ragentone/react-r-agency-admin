import { useCallback, useEffect, useState } from 'react';

import { ShopOrderApi } from '../order.api';
import type { IShopOrderRow } from '../order.types';

/** Order list of `/admin/shop/orders`. */
export const useShopOrders = () => {
  const [rows, setRows] = useState<IShopOrderRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopOrderApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { rows, error, reload };
};
