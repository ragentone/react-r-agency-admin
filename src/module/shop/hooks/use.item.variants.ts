import { useCallback, useEffect, useState } from 'react';

import type { IShopResult } from '../types';
import { ShopVariantApi } from '../variant.api';
import type { IShopItemVariants, IShopVariantRow } from '../variant.types';

/** Options and variants of one saved article. */
export const useItemVariants = (itemId: string) => {
  const [data, setData] = useState<IShopItemVariants | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopVariantApi.item(itemId).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setData(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [itemId, tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopItemVariants>>) => {
    setBusy(true);
    const result = await request;
    setBusy(false);
    if (result.data) setData(result.data);
    return result;
  };

  return {
    data,
    error,
    busy,
    retry,
    generate: (optionIds: string[]) => apply(ShopVariantApi.saveItem(itemId, optionIds)),
    update: (variantId: string, values: Pick<IShopVariantRow, 'price' | 'stock' | 'active'>) =>
      apply(ShopVariantApi.updateVariant(itemId, variantId, values)),
  };
};
