import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IShopBlock } from '../block.types';
import { saveWithImages } from '../image.save';
import { useImageUpload } from './use.image.upload';
import type { ShopLayoutAdmin } from './use.shop.layout';

/** One block in the drawer; "apply" saves it into the draft (new blocks go to the end, or above the article list). */
export const useBlockForm = (admin: ShopLayoutAdmin, block: IShopBlock, close: () => void) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState(block);
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof IShopBlock>(key: K, value: IShopBlock[K]) => {
    setValues(previous => ({ ...previous, [key]: value }));
    setInvalid(previous => (previous?.field === key ? null : previous));
  };

  const upload = useImageUpload(image => set('image', image));

  const submit = async () => {
    const blocks = admin.layout?.blocks ?? [];
    setBusy(true);
    const result = await saveWithImages('block', values.image ? [values.image] : [], images => {
      const next = { ...values, image: images[0] ?? null };
      if (blocks.some(item => item.id === next.id)) {
        return admin.save(blocks.map(item => (item.id === next.id ? next : item)));
      }
      // On a category page new blocks start above the article list.
      const listing = blocks.findIndex(item => item.type === 'listing');
      const list = [...blocks];
      list.splice(listing < 0 ? list.length : listing, 0, next);
      return admin.save(list);
    });
    setBusy(false);
    if (result.ok) return close();
    const error = result.error ?? 'error.unknown';
    setInvalid(result.field ? { field: result.field, error } : null);
    toast.error(t(error));
  };

  return {
    values,
    set,
    upload,
    busy,
    submit,
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
  };
};

export type BlockForm = ReturnType<typeof useBlockForm>;
