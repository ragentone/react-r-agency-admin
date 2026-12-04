import { useCallback, useEffect, useState } from 'react';

import { ShopFieldApi } from '../field.api';
import type { IShopFieldSet } from '../field.types';
import type { IShopResult } from '../types';

/** State of `/admin/shop/fields`. */
export const useShopFields = () => {
  const [sets, setSets] = useState<IShopFieldSet[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopFieldApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setSets(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopFieldSet[]>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.data) setSets(result.data);
    return result;
  };

  return {
    sets,
    error,
    saving,
    retry,
    save: (id: string | null, values: Omit<IShopFieldSet, 'id'>) =>
      apply(ShopFieldApi.save(id, values)),
    remove: (id: string) => apply(ShopFieldApi.remove(id)),
  };
};

export type ShopFields = ReturnType<typeof useShopFields>;
