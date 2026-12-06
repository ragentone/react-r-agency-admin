import { useCallback, useEffect, useState } from 'react';

import type { IShopResult } from '../types';
import { ShopVariantApi } from '../variant.api';
import type { IShopVariantGroup, IShopVariantGroupValues } from '../variant.types';

/** State of `/admin/shop/variants`: property groups. */
export const useShopVariants = () => {
  const [groups, setGroups] = useState<IShopVariantGroup[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopVariantApi.groups().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setGroups(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopVariantGroup[]>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.data) setGroups(result.data);
    return result;
  };

  return {
    groups,
    error,
    saving,
    retry,
    save: (id: string | null, values: IShopVariantGroupValues) =>
      apply(ShopVariantApi.saveGroup(id, values)),
    remove: (id: string) => apply(ShopVariantApi.removeGroup(id)),
  };
};

export type ShopVariants = ReturnType<typeof useShopVariants>;
