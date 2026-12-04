import { useCallback, useEffect, useState } from 'react';

import { ShopCategoryApi } from '../category.api';
import type { IShopCategory, IShopCategoryValues, ShopMoveDirection } from '../category.types';
import type { IShopResult } from '../types';

/** State of `/admin/shop/categories`. Every change answers with the whole list. */
export const useShopCategories = () => {
  const [categories, setCategories] = useState<IShopCategory[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopCategoryApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setCategories(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async (request: Promise<IShopResult<IShopCategory[]>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.data) setCategories(result.data);
    return result;
  };

  return {
    categories,
    error,
    saving,
    retry,
    save: (id: string | null, values: IShopCategoryValues) =>
      apply(ShopCategoryApi.save(id, values)),
    move: (id: string, direction: ShopMoveDirection) => apply(ShopCategoryApi.move(id, direction)),
    place: (id: string, drop: { parentId: string | null; index: number }) =>
      apply(ShopCategoryApi.place(id, drop.parentId, drop.index)),
    remove: (id: string) => apply(ShopCategoryApi.remove(id)),
  };
};

export type ShopCategories = ReturnType<typeof useShopCategories>;
