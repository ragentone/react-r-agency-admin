import { useCallback, useEffect, useState } from 'react';

import { ShopCategoryApi } from '../category.api';
import type { IShopCategory } from '../category.types';
import { ShopChannelApi } from '../channel.api';
import type { IShopChannel, IShopChannelValues } from '../channel.types';
import type { IShopResult } from '../types';

/** State of `/admin/shop/channels`; categories are needed for the entry point. */
export const useShopChannels = () => {
  const [data, setData] = useState<{
    channels: IShopChannel[];
    categories: IShopCategory[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([ShopChannelApi.list(), ShopCategoryApi.list()]).then(([a, b]) => {
      if (cancelled) return;
      const failed = [a, b].find(result => !result.ok);
      setError(failed ? (failed.error ?? 'error.unknown') : null);
      if (a.data && b.data) setData({ channels: a.data, categories: b.data });
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopChannel[]>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    const channels = result.data;
    if (channels) setData(previous => (previous ? { ...previous, channels } : previous));
    return result;
  };

  return {
    data,
    error,
    saving,
    retry,
    save: (id: string | null, values: IShopChannelValues) => apply(ShopChannelApi.save(id, values)),
    remove: (id: string) => apply(ShopChannelApi.remove(id)),
  };
};

export type ShopChannels = ReturnType<typeof useShopChannels>;
