import { useEffect, useState } from 'react';

import { ShopFlowApi } from '../flow.api';
import type { IShopFlowRow } from '../flow.types';

/** All flows of the shop; `reload` fetches them again. */
export const useShopFlows = () => {
  const [rows, setRows] = useState<IShopFlowRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopFlowApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data?.rows ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { rows, error, reload: () => setTick(value => value + 1) };
};
