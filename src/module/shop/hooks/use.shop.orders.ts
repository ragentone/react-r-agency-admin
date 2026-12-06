import { useCallback, useEffect, useState } from 'react';

import { ShopOrderApi } from '../order.api';
import type { IShopOrderRow } from '../order.types';
import { activeFilter } from './use.shop.sales';

/** Order list of `/admin/shop/orders`, filtered on the server. */
export const useShopOrders = (filter: Record<string, string> = {}) => {
  const [rows, setRows] = useState<IShopOrderRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [tick, setTick] = useState(0);
  const key = JSON.stringify(activeFilter(filter));

  useEffect(() => {
    let cancelled = false;
    void ShopOrderApi.list(JSON.parse(key)).then(result => {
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

  return { rows, total, error, reload };
};
