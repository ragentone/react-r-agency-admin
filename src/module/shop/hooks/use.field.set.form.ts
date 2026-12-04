import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { toSetForm, toSetValues } from '../field.form';
import type { IShopFieldForm, IShopFieldSet } from '../field.types';
import type { IShopResult } from '../types';
import type { ShopFields } from './use.shop.fields';

/** Form of the field set drawer. */
export const useFieldSetForm = (
  admin: ShopFields,
  set: IShopFieldSet | null,
  close: () => void
) => {
  const { t } = useTranslation('shop');
  const [values, setValues] = useState(() => toSetForm(set));
  const [error, setError] = useState<string | null>(null);

  const finish = (result: IShopResult<unknown>, message: string) => {
    if (!result.ok) {
      const key = result.error ?? 'error.unknown';
      setError(result.field === 'name' ? t(key) : null);
      toast.error(t(key));
      return;
    }
    toast.success(t(message));
    close();
  };

  const setFields = (fields: IShopFieldForm[]) => setValues(previous => ({ ...previous, fields }));

  return {
    values,
    error,
    setFields,
    rename: (name: string) => {
      setError(null);
      setValues(previous => ({ ...previous, name }));
    },
    change: (key: string, change: Partial<IShopFieldForm>) =>
      setValues(previous => ({
        ...previous,
        fields: previous.fields.map(f => (f.key === key ? { ...f, ...change } : f)),
      })),
    move: (from: number, step: -1 | 1) => {
      const next = [...values.fields];
      const [moved] = next.splice(from, 1);
      if (moved) next.splice(from + step, 0, moved);
      setFields(next);
    },
    submit: async () => {
      const checked = toSetValues(values);
      if (!checked) return void toast.error(t('error.fields_invalid'));
      finish(await admin.save(set?.id ?? null, checked), 'toast.saved');
    },
    remove: async () => {
      if (set) finish(await admin.remove(set.id), 'toast.deleted');
    },
  };
};

export type FieldSetForm = ReturnType<typeof useFieldSetForm>;
