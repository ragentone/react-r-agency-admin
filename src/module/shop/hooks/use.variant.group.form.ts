import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  type IShopVariantGroup,
  type IShopVariantGroupValues,
  SHOP_VARIANT_LIMITS,
} from '../variant.types';
import type { ShopVariants } from './use.shop.variants';

export interface IVariantOptionDraft {
  key: number;
  id: string | null;
  label: string;
  color: string;
}

/** Form of one property group. Options keep their id, so combinations stay linked. */
export const useVariantGroupForm = (
  admin: ShopVariants,
  group: IShopVariantGroup | null,
  done: () => void
) => {
  const { t } = useTranslation('shop');
  const [name, setName] = useState(group?.name ?? '');
  const [options, setOptions] = useState<IVariantOptionDraft[]>(() =>
    group?.options.length
      ? group.options.map((option, key) => ({
          key,
          id: option.id,
          label: option.label,
          color: option.color ?? '',
        }))
      : [{ key: 0, id: null, label: '', color: '' }]
  );
  const [nextKey, setNextKey] = useState(options.length);
  const [error, setError] = useState<string | null>(null);

  const fail = (code?: string) => setError(t(code ?? 'error.unknown'));

  const addOption = () => {
    setOptions(previous => [...previous, { key: nextKey, id: null, label: '', color: '' }]);
    setNextKey(value => value + 1);
  };

  const changeOption = (key: number, change: Partial<IVariantOptionDraft>) =>
    setOptions(previous => previous.map(row => (row.key === key ? { ...row, ...change } : row)));

  const removeOption = (key: number) =>
    setOptions(previous => previous.filter(row => row.key !== key));

  const submit = async () => {
    const values: IShopVariantGroupValues = {
      name,
      options: options.map(row => ({
        id: row.id,
        label: row.label,
        color: row.color.trim() || null,
      })),
    };
    const result = await admin.save(group?.id ?? null, values);
    if (result.ok) done();
    else fail(result.error);
  };

  const removeGroup = async () => {
    if (!group) return;
    const result = await admin.remove(group.id);
    if (result.ok) done();
    else fail(result.error);
  };

  return {
    name,
    setName,
    options,
    addOption,
    changeOption,
    removeOption,
    canAddOption: options.length < SHOP_VARIANT_LIMITS.options,
    error,
    submit,
    removeGroup,
  };
};

export type VariantGroupForm = ReturnType<typeof useVariantGroupForm>;
