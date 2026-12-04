import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { saveWithImages } from '../image.save';
import type { IShopImage } from '../image.types';
import type { IShopReference, IShopReferenceForm } from '../reference.types';
import type { IShopResult } from '../types';
import { useImageUpload } from './use.image.upload';
import type { ShopReferences } from './use.shop.references';

const toForm = (reference: IShopReference | null): IShopReferenceForm => ({
  title: reference?.title ?? '',
  slug: reference?.slug ?? '',
  description: reference?.description ?? '',
  categoryId: reference?.categoryId ?? null,
  consent: reference?.consent ?? false,
  active: reference?.active ?? false,
  featured: reference?.featured ?? false,
  items: reference?.items ?? [],
  images: reference?.images ?? [],
  before: reference?.before ?? [],
  after: reference?.after ?? [],
});

/** Form of the reference drawer; the drawer is remounted for every reference. */
export const useReferenceForm = (
  admin: ShopReferences,
  reference: IShopReference | null,
  close: () => void
) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState(() => toForm(reference));
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof IShopReferenceForm>(key: K, value: IShopReferenceForm[K]) => {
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

  const append = (key: 'images' | 'before' | 'after') => (image: IShopImage) =>
    setValues(previous => ({ ...previous, [key]: [...previous[key], image] }));
  const uploads = {
    images: useImageUpload(append('images')),
    before: useImageUpload(append('before')),
    after: useImageUpload(append('after')),
  };

  /* Three image lists: if one step fails, everything just uploaded is removed again. */
  const save = () => {
    const { items, ...rest } = values;
    const base = { ...rest, itemIds: items.map(item => item.id) };
    return saveWithImages('reference', values.images, images =>
      saveWithImages('refbefore', values.before, before =>
        saveWithImages('refafter', values.after, after =>
          admin.save(reference?.id ?? null, { ...base, images, before, after })
        )
      )
    );
  };

  return {
    values,
    set,
    uploads,
    uploading: Object.values(uploads).some(upload => upload.busy),
    busy,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
    submit: async () => {
      setBusy(true);
      const result = await save();
      setBusy(false);
      finish(result, 'toast.saved');
    },
    remove: async () => {
      if (reference) finish(await admin.remove(reference.id), 'toast.deleted');
    },
  };
};

export type ReferenceForm = ReturnType<typeof useReferenceForm>;
