import { useCallback, useEffect, useState } from 'react';

import { ShopAdminApi } from '../api';
import { ShopCategoryApi } from '../category.api';
import type { IShopCategory } from '../category.types';
import { ShopChannelApi } from '../channel.api';
import type { IShopChannel } from '../channel.types';
import type { IShopTaxRate, ShopTaxMode } from '../types';

export interface IShopItemMeta {
  categories: IShopCategory[];
  channels: IShopChannel[];
  taxRates: IShopTaxRate[];
  taxMode: ShopTaxMode;
}

/** What the article editor needs to choose from. */
export const useItemMeta = () => {
  const [meta, setMeta] = useState<IShopItemMeta | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([ShopCategoryApi.list(), ShopChannelApi.list(), ShopAdminApi.overview()]).then(
      ([categories, channels, overview]) => {
        if (cancelled) return;
        const failed = [categories, channels, overview].find(result => !result.ok);
        setError(failed ? (failed.error ?? 'error.unknown') : null);
        if (!categories.data || !channels.data || !overview.data) return;
        setMeta({
          categories: categories.data,
          channels: channels.data,
          taxRates: overview.data.taxRates,
          taxMode: overview.data.settings.taxMode,
        });
      }
    );
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  return { meta, error, retry };
};
