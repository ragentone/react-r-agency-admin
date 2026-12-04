import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { ShopLayoutApi } from '../block.api';
import { withListing } from '../block.defaults';
import type { IShopBlock, IShopLayout } from '../block.types';
import { ShopCategoryApi } from '../category.api';
import type { IShopCategory } from '../category.types';
import type { IShopResult } from '../types';

/** Blocks of the start page or a category; every change is saved as draft right away. */
export const useShopLayout = (categoryId: string | null) => {
  const { t } = useTranslation('shop');
  const [layout, setLayout] = useState<IShopLayout | null>(null);
  const [categories, setCategories] = useState<IShopCategory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([ShopLayoutApi.get(categoryId), ShopCategoryApi.list()]).then(
      ([page, tree]) => {
        if (cancelled) return;
        setError(page.ok && tree.ok ? null : (page.error ?? tree.error ?? 'error.unknown'));
        if (page.data) setLayout(page.data);
        if (tree.data) setCategories(tree.data);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [categoryId, tick]);

  const apply = async (request: Promise<IShopResult<IShopLayout>>) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.data) setLayout(result.data);
    return result;
  };

  /** For actions without a form: shows the error itself. */
  const act = async (request: Promise<IShopResult<IShopLayout>>, done?: string) => {
    const result = await apply(request);
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
    else if (done) toast.success(t(done));
  };

  const save = (blocks: IShopBlock[]) => apply(ShopLayoutApi.save(categoryId, blocks));

  const shown = layout && categoryId ? { ...layout, blocks: withListing(layout.blocks) } : layout;

  return {
    categoryId,
    layout: shown,
    categories,
    error,
    saving,
    save,
    retry: useCallback(() => {
      setError(null);
      setTick(value => value + 1);
    }, []),
    change: (blocks: IShopBlock[]) => act(ShopLayoutApi.save(categoryId, blocks)),
    publish: () => act(ShopLayoutApi.publish(categoryId), 'home.publishedToast'),
    discard: () => act(ShopLayoutApi.discard(categoryId), 'toast.saved'),
  };
};

export type ShopLayoutAdmin = ReturnType<typeof useShopLayout>;
