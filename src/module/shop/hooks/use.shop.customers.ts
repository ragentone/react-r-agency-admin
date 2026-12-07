import { useCallback, useEffect, useState } from 'react';

import { ShopCustomerApi } from '../customer.api';
import type { IShopCustomerRow } from '../customer.types';

export interface IShopCustomerPaging {
  page: number;
  size: number;
  search: string;
}

/** Customers of `/admin/shop/customers`, one page at a time. */
export const useShopCustomers = (paging: IShopCustomerPaging) => {
  const [rows, setRows] = useState<IShopCustomerRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const { page, size, search } = paging;

  useEffect(() => {
    let cancelled = false;
    void ShopCustomerApi.list(page, size, search).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data?.rows ?? null);
      setTotal(result.data?.total ?? 0);
    });
    return () => {
      cancelled = true;
    };
  }, [page, size, search, tick]);

  const reload = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { rows, total, error, reload };
};
