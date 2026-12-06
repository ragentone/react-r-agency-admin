import { useCallback, useEffect, useState } from 'react';

import { type IShopSaleFilter, ShopSaleApi } from '../sale.api';
import type { IShopSaleRow } from '../sale.types';

/** Only the filters that are set ("Alle" = not set) go to the server. */
export const activeFilter = (filter: Record<string, string>) =>
  Object.fromEntries(Object.entries(filter).filter(([, value]) => value && value !== 'all'));

/** Shop orders of `/admin/shop/orders`, filtered on the server. A change reloads the list. */
export const useShopSales = (filter: Record<string, string> = {}) => {
  const [rows, setRows] = useState<IShopSaleRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [tick, setTick] = useState(0);
  const key = JSON.stringify(activeFilter(filter));

  useEffect(() => {
    let cancelled = false;
    void ShopSaleApi.list(JSON.parse(key) as IShopSaleFilter).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data?.rows ?? null);
      setTotal(result.data?.total ?? 0);
    });
    return () => {
      cancelled = true;
    };
  }, [key, tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  // The reply of an update is unfiltered: reload so the list keeps the chosen filter.
  const update = async (...args: Parameters<typeof ShopSaleApi.update>) => {
    const result = await ShopSaleApi.update(...args);
    if (result.ok) setTick(value => value + 1);
    return result;
  };

  return { rows, total, error, reload, update };
};

export type ShopSales = ReturnType<typeof useShopSales>;
