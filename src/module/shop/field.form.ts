import type {
  IShopFieldForm,
  IShopFieldSet,
  IShopFieldSetForm,
  IShopOptionForm,
} from './field.types';
import { parseMoney } from './item.form';

let counter = 0;
const nextKey = () => `field-${++counter}`;

export const newOption = (): IShopOptionForm => ({
  key: nextKey(),
  label: '',
  surcharge: '',
  surchargeMode: 'once',
});

export const newField = (): IShopFieldForm => ({
  key: nextKey(),
  label: '',
  help: '',
  type: 'text',
  usage: 'customer',
  required: false,
  min: '',
  max: '',
  options: [newOption()],
});

const asText = (value: number | null) => (value === null ? '' : String(value));

export const toSetForm = (set: IShopFieldSet | null): IShopFieldSetForm => ({
  name: set?.name ?? '',
  fields: (set?.fields ?? []).map(field => ({
    ...field,
    key: field.id ?? nextKey(),
    min: asText(field.min),
    max: asText(field.max),
    options: field.options.length
      ? field.options.map(option => ({
          ...option,
          key: option.id ?? nextKey(),
          surcharge: option.surcharge ? (option.surcharge / 100).toFixed(2).replace('.', ',') : '',
        }))
      : [newOption()],
  })),
});

const parseBound = (text: string): number | null | undefined => {
  const value = text.trim();
  if (!value) return null;
  return /^-?\d{1,9}$/.test(value) ? Number(value) : undefined;
};

/** null if a number cannot be read. */
export const toSetValues = (form: IShopFieldSetForm): Omit<IShopFieldSet, 'id'> | null => {
  let valid = true;
  const fields = form.fields.map(({ key, ...field }) => {
    void key;
    const isSelect = field.type === 'select' || field.type === 'multiselect';
    const used = isSelect ? field.options : field.type === 'boolean' ? [field.options[0]!] : [];
    const options = used.map(({ key: optionKey, surcharge, ...option }) => {
      void optionKey;
      // Only customers pay for their choice.
      const cents = field.usage === 'customer' ? parseMoney(surcharge) : null;
      if (cents === undefined) valid = false;
      return { ...option, surcharge: cents ?? 0 };
    });
    const min = field.type === 'number' ? parseBound(field.min) : null;
    const max = ['number', 'text', 'textarea'].includes(field.type) ? parseBound(field.max) : null;
    if (min === undefined || max === undefined) valid = false;
    return { ...field, options, min: min ?? null, max: max ?? null };
  });
  return valid ? { name: form.name, fields } : null;
};
