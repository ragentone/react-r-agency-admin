import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { saveWithImages } from '../image.save';
import { ShopItemApi } from '../item.api';
import { newItemForm, toItemForm, toItemValues } from '../item.form';
import type { IShopItemForm, ShopItemTab, ShopItemType } from '../item.types';
import type { IShopResult } from '../types';
import { useImageUpload } from './use.image.upload';

const TAB_OF: Record<string, ShopItemTab> = {
  images: 'images',
  price: 'price',
  stock: 'price',
  weight: 'price',
  taxRateId: 'price',
  deliveryTime: 'price',
  conditionNote: 'price',
  categoryIds: 'assign',
  channelIds: 'assign',
  slug: 'seo',
  seoTitle: 'seo',
  seoDescription: 'seo',
};

/** Form of the article drawer; `form` is null until loaded or a type is picked. */
export const useItemForm = (id: string | null, done: () => void) => {
  const { t } = useTranslation('shop');
  const [form, setForm] = useState<IShopItemForm | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);
  const [tab, setTab] = useState<ShopItemTab>('general');
  const [invalid, setInvalid] = useState<{ field: string; error: string } | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    void ShopItemApi.get(id).then(result => {
      if (cancelled) return;
      if (result.data) setForm(toItemForm(result.data));
      else setLoadError(result.error ?? 'error.unknown');
    });
    return () => {
      cancelled = true;
    };
  }, [id, tick]);

  const upload = useImageUpload(image =>
    setForm(previous =>
      previous ? { ...previous, images: [...previous.images, image] } : previous
    )
  );

  const reject = (field: string | null | undefined, error: string) => {
    setInvalid(field ? { field, error } : null);
    if (field) setTab(TAB_OF[field] ?? 'general');
    toast.error(t(error));
  };

  const finish = (result: IShopResult<unknown>, message: string) => {
    setBusy(false);
    if (!result.ok) return reject(result.field, result.error ?? 'error.unknown');
    toast.success(t(message));
    done();
  };

  return {
    form,
    loadError,
    upload,
    reload: () => {
      setLoadError(null);
      setTick(value => value + 1);
    },
    busy,
    tab,
    setTab,
    /* Picking another type after "back" keeps what was typed. */
    start: (type: ShopItemType, channelIds: string[]) =>
      setForm(previous => {
        if (!previous) return newItemForm(type, channelIds);
        return { ...previous, type, priceMode: type === 'product' ? 'fixed' : previous.priceMode };
      }),
    set: <K extends keyof IShopItemForm>(key: K, value: IShopItemForm[K]) => {
      setForm(previous => (previous ? { ...previous, [key]: value } : previous));
      setInvalid(previous => (previous?.field === key ? null : previous));
    },
    errorOf: (field: string) => (invalid?.field === field ? t(invalid.error) : null),
    submit: async () => {
      if (!form) return;
      const checked = toItemValues(form);
      if ('field' in checked) return reject(checked.field, `error.${checked.field}_invalid`);
      setBusy(true);
      const { values } = checked;
      const result = await saveWithImages('item', values.images, images =>
        ShopItemApi.save(id, { ...values, images })
      );
      finish(result, 'toast.saved');
    },
    remove: async () => {
      if (!id) return;
      setBusy(true);
      finish(await ShopItemApi.remove(id), 'toast.deleted');
    },
  };
};

export type ItemForm = ReturnType<typeof useItemForm> & { form: IShopItemForm };
