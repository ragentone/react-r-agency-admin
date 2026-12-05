import { useCallback, useEffect, useState } from 'react';

import { ShopRequestApi } from '../request.api';
import type { IShopRequestRow, ShopRequestFilter } from '../request.types';

/** Inbox of `/admin/shop/requests` for one status (`all` = every status). */
export const useShopRequests = (filter: ShopRequestFilter) => {
  const [rows, setRows] = useState<IShopRequestRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopRequestApi.list(filter).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [filter, tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { rows, error, reload };
};
