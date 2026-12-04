import { useCallback, useEffect, useState } from 'react';

import { type IShopPages, ShopPageApi, type ShopPageKey } from '../page.api';
import type { IShopResult } from '../types';

/** State of `/admin/shop/pages`. */
export const useShopPages = () => {
  const [data, setData] = useState<IShopPages | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopPageApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setData(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const apply = async (request: Promise<IShopResult<IShopPages>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.data) setData(result.data);
    return result;
  };

  return {
    data,
    error,
    saving,
    retry: useCallback(() => {
      setError(null);
      setTick(value => value + 1);
    }, []),
    save: (key: ShopPageKey, content: string) => apply(ShopPageApi.save(key, content)),
    setIndexing: (indexing: boolean) => apply(ShopPageApi.indexing(indexing)),
  };
};

export type ShopPagesAdmin = ReturnType<typeof useShopPages>;
