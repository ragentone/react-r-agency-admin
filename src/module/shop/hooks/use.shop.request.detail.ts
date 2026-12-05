import { useCallback, useEffect, useState } from 'react';

import { ShopRequestApi } from '../request.api';
import type { IShopRequestDetail } from '../request.types';

/** One request with contact data and positions, loaded when `id` is set. */
export const useShopRequestDetail = (id: string | null) => {
  const [detail, setDetail] = useState<IShopRequestDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    void ShopRequestApi.get(id).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setDetail(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [id, tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { detail, error, retry };
};
