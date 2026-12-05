import { useCallback, useEffect, useState } from 'react';

import { ShopSaleApi } from '../sale.api';
import type { IShopSaleRow } from '../sale.types';

/** Shop orders of `/admin/shop/orders`; a change replaces the list with the answer. */
export const useShopSales = () => {
  const [rows, setRows] = useState<IShopSaleRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopSaleApi.list().then(result => {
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

  const update = async (...args: Parameters<typeof ShopSaleApi.update>) => {
    const result = await ShopSaleApi.update(...args);
    if (result.ok && result.data) setRows(result.data);
    return result;
  };

  return { rows, error, reload, update };
};

export type ShopSales = ReturnType<typeof useShopSales>;
