import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { ShopLayoutApi } from '../block.api';
import type { IShopBlock, IShopLayout } from '../block.types';
import { ShopCategoryApi } from '../category.api';
import type { IShopCategory } from '../category.types';
import type { IShopResult } from '../types';

/** State of `/admin/shop/home`; every change is saved as draft right away. */
export const useShopLayout = () => {
  const { t } = useTranslation('shop');
  const [layout, setLayout] = useState<IShopLayout | null>(null);
  const [categories, setCategories] = useState<IShopCategory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([ShopLayoutApi.get(), ShopCategoryApi.list()]).then(([page, tree]) => {
      if (cancelled) return;
      setError(page.ok && tree.ok ? null : (page.error ?? tree.error ?? 'error.unknown'));
      if (page.data) setLayout(page.data);
      if (tree.data) setCategories(tree.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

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

  const save = (blocks: IShopBlock[]) => apply(ShopLayoutApi.save(blocks));

  return {
    layout,
    categories,
    error,
    saving,
    save,
    retry: useCallback(() => {
      setError(null);
      setTick(value => value + 1);
    }, []),
    change: (blocks: IShopBlock[]) => act(ShopLayoutApi.save(blocks)),
    publish: () => act(ShopLayoutApi.publish(), 'home.publishedToast'),
    discard: () => act(ShopLayoutApi.discard(), 'toast.saved'),
  };
};

export type ShopLayoutAdmin = ReturnType<typeof useShopLayout>;
