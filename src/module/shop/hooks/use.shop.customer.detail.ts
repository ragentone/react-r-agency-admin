import { useCallback, useEffect, useState } from 'react';

import { ShopCustomerApi } from '../customer.api';
import type { IShopCustomerDetail } from '../customer.types';

/** One customer for the drawer; `reload` fetches again (after saving, after a request changed). */
export const useShopCustomerDetail = (id: string | null) => {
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

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { detail, error, reload };
};
