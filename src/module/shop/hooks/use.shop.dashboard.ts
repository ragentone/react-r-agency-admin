import { useCallback, useEffect, useState } from 'react';

import type { IShopDashboard } from '../dashboard.api';
import { ShopDashboardApi } from '../dashboard.api';

/** Open tasks of the shop admin. */
export const useShopDashboard = () => {
  const [data, setData] = useState<IShopDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopDashboardApi.get().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setData(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { data, error, retry };
};
