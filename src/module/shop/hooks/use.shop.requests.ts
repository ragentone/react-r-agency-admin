import { useCallback, useEffect, useState } from 'react';

import { ShopRequestApi } from '../request.api';
import type { IShopRequestRow, ShopRequestFilter } from '../request.types';

export interface IShopRequestPaging {
  page: number;
  size: number;
  search: string;
}

/** Inbox of `/admin/shop/requests` for one status (`all` = every status), one page at a time. */
export const useShopRequests = (
  filter: ShopRequestFilter,
  paging: IShopRequestPaging = { page: 1, size: 25, search: '' }
) => {
  const [rows, setRows] = useState<IShopRequestRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const { page, size, search } = paging;

  useEffect(() => {
    let cancelled = false;
    void ShopRequestApi.list(filter, page, size, search).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data?.rows ?? null);
      setTotal(result.data?.total ?? 0);
    });
    return () => {
      cancelled = true;
    };
  }, [filter, page, size, search, tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { rows, total, error, reload };
};
