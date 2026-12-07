import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IShopCategory, IShopCategoryValues } from '../category.types';
import { saveWithImages } from '../image.save';
import type { IShopResult } from '../types';
import { useImageUpload } from './use.image.upload';
import type { ShopCategories } from './use.shop.categories';

/** Form of the category drawer; the drawer is remounted for every category. */
export const useCategoryForm = (
  admin: ShopCategories,
  category: IShopCategory | null,
  close: () => void,
  parentId: string | null = null
) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState<IShopCategoryValues>({
    parentId: category ? category.parentId : parentId,
    name: category?.name ?? '',
    slug: category?.slug ?? '',
    description: category?.description ?? '',
    active: category?.active ?? true,
    listViews: category?.listViews ?? [],
    listDefault: category?.listDefault ?? 'grid4',
    images: category?.images ?? [],
    seoTitle: category?.seoTitle ?? '',
    seoDescription: category?.seoDescription ?? '',
  });
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);

  const [busy, setBusy] = useState(false);

  const set = <K extends keyof IShopCategoryValues>(key: K, value: IShopCategoryValues[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setInvalid(previous => (previous?.field === key ? null : previous));
  };

  const finish = (result: IShopResult<unknown>, message: string) => {
    if (!result.ok) {
      const error = result.error ?? 'error.unknown';
      setInvalid(result.field ? { field: result.field, error } : null);
      toast.error(t(error));
      return;
    }
    toast.success(t(message));
    close();
  };

  const upload = useImageUpload(image => setValues(previous => ({ ...previous, images: [image] })));

  return {
    upload,
    busy,
    values,
    set,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
    submit: async () => {
      setBusy(true);
      const result = await saveWithImages('category', values.images, images =>
        admin.save(category?.id ?? null, { ...values, images })
      );
      setBusy(false);
      finish(result, 'toast.saved');
    },
    remove: async () => {
      if (category) finish(await admin.remove(category.id), 'toast.deleted');
    },
  };
};

export type CategoryForm = ReturnType<typeof useCategoryForm>;
