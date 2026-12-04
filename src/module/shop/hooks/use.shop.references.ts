import { useCallback, useEffect, useState } from 'react';

import { ShopCategoryApi } from '../category.api';
import type { IShopCategory, ShopMoveDirection } from '../category.types';
import { ShopReferenceApi } from '../reference.api';
import type { IShopReference, IShopReferenceValues } from '../reference.types';
import type { IShopResult } from '../types';

/** State of `/admin/shop/references`; categories are needed in the editor. */
export const useShopReferences = () => {
  const [data, setData] = useState<{
    references: IShopReference[];
    categories: IShopCategory[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([ShopReferenceApi.list(), ShopCategoryApi.list()]).then(([a, b]) => {
      if (cancelled) return;
      const failed = [a, b].find(result => !result.ok);
      setError(failed ? (failed.error ?? 'error.unknown') : null);
      if (a.data && b.data) setData({ references: a.data, categories: b.data });
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopReference[]>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    const references = result.data;
    if (references) setData(previous => (previous ? { ...previous, references } : previous));
    return result;
  };

  return {
    data,
    error,
    saving,
    retry,
    save: (id: string | null, values: IShopReferenceValues) =>
      apply(ShopReferenceApi.save(id, values)),
    move: (id: string, direction: ShopMoveDirection) => apply(ShopReferenceApi.move(id, direction)),
    remove: (id: string) => apply(ShopReferenceApi.remove(id)),
  };
};

export type ShopReferences = ReturnType<typeof useShopReferences>;
