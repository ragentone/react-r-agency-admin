import type { IShopItem, IShopItemForm, IShopItemValues, ShopItemType } from './item.types';

/** "1.234,50" or "1234.5" → cents; null = empty, undefined = not a number. */
export const parseMoney = (text: string): number | null | undefined => {
  const value = text.trim();
  if (!value) return null;
  if (!/^(\d{1,3}(\.\d{3})+(,\d{1,2})?|\d+([.,]\d{1,2})?)$/.test(value)) return undefined;
  const plain = /,|\.\d{3}/.test(value) ? value.replace(/\./g, '') : value;
  return Math.round(Number(plain.replace(',', '.')) * 100);
};

const parseCount = (text: string): number | null | undefined => {
  const value = text.trim();
  if (!value) return null;
  return /^\d{1,7}$/.test(value) ? Number(value) : undefined;
};

const asText = (value: number | null) => (value === null ? '' : String(value));

export const newItemForm = (type: ShopItemType, channelIds: string[]): IShopItemForm => ({
  type,
  title: '',
  slug: '',
  shortDescription: '',
  description: '',
  price: '',
  priceMode: 'fixed',
  taxRateId: null,
  condition: 'new',
  conditionNote: '',
  stock: '',
  deliveryTime: '',
  weight: '',
  mainCategoryId: null,
  categoryIds: [],
  channelIds,
  images: [],
  active: false,
  seoTitle: '',
  seoDescription: '',
});

export const toItemForm = (item: IShopItem): IShopItemForm => {
  const { id, number, ...rest } = item;
  void id;
  void number; // shown in the title, never sent back
  return {
    ...rest,
    price: item.price === null ? '' : (item.price / 100).toFixed(2).replace('.', ','),
    stock: asText(item.stock),
    weight: asText(item.weight),
  };
};

/** Returns the field that is not a number, or the values to send. */
export const toItemValues = (
  form: IShopItemForm
): { field: 'price' | 'stock' | 'weight' } | { values: IShopItemValues } => {
  const price = parseMoney(form.price);
  const stock = parseCount(form.stock);
  const weight = parseCount(form.weight);
  if (price === undefined) return { field: 'price' };
  if (stock === undefined) return { field: 'stock' };
  if (weight === undefined) return { field: 'weight' };
  return { values: { ...form, price, stock, weight } };
};
