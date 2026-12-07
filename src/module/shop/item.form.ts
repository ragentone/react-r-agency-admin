import type { IShopItem, IShopItemForm, IShopItemValues, ShopItemType } from './item.types';
import { toPackages, toPackagesForm } from './package.form';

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

const pad = (value: number) => String(value).padStart(2, '0');

/** ISO time from the server → value of a local date-time input. */
export const toLocalInput = (iso: string): string => {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/** Value of a local date-time input → ISO time for the server; '' = no date. */
export const fromLocalInput = (value: string): string => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString() : '';
};

export const newItemForm = (type: ShopItemType, channelIds: string[]): IShopItemForm => ({
  type,
  title: '',
  slug: '',
  shortDescription: '',
  description: '',
  price: '',
  priceNet: '',
  priceInput: 'gross',
  priceMode: 'fixed',
  taxRateId: null,
  condition: 'new',
  conditionNote: '',
  itemView: 'route',
  stock: '',
  minStock: '',
  minQuantity: '1',
  priceTiers: [],
  variantStockByItem: false,
  deliveryTime: '',
  weight: '',
  ean: '',
  compareAtPrice: '',
  manufacturerName: '',
  manufacturerAddress: '',
  safetyNotice: '',
  warrantyMonths: '',
  contentAmount: '',
  contentUnit: '',
  lengthMm: '',
  widthMm: '',
  heightMm: '',
  publishAt: '',
  hideAt: '',
  mainCategoryId: null,
  categoryIds: [],
  channelIds,
  images: [],
  files: [],
  active: false,
  requestUpload: false,
  seoTitle: '',
  seoDescription: '',
  packages: toPackagesForm(),
  fieldSetIds: [],
  fieldValues: {},
});

export const toItemForm = (item: IShopItem): IShopItemForm => {
  const { id, number, ...rest } = item;
  void id;
  void number; // shown in the title, never sent back
  return {
    ...rest,
    packages: toPackagesForm(item.packages),
    fieldSetIds: item.fieldSetIds ?? [],
    fieldValues: item.fieldValues ?? {},
    files: item.files ?? [],
    price: item.price === null ? '' : (item.price / 100).toFixed(2).replace('.', ','),
    priceNet: item.priceNet === null ? '' : (item.priceNet / 100).toFixed(2).replace('.', ','),
    minQuantity: asText(item.minQuantity ?? 1),
    priceTiers: (item.priceTiers ?? []).map(tier => ({
      fromQuantity: String(tier.fromQuantity),
      price: (tier.priceCents / 100).toFixed(2).replace('.', ','),
    })),
    stock: asText(item.stock),
    minStock: asText(item.minStock),
    weight: asText(item.weight),
    ean: item.ean ?? '',
    compareAtPrice:
      item.compareAtPrice === null ? '' : (item.compareAtPrice / 100).toFixed(2).replace('.', ','),
    lengthMm: asText(item.lengthMm),
    manufacturerName: item.manufacturerName ?? '',
    manufacturerAddress: item.manufacturerAddress ?? '',
    safetyNotice: item.safetyNotice ?? '',
    warrantyMonths: asText(item.warrantyMonths),
    contentAmount: asText(item.contentAmount),
    contentUnit: item.contentUnit ?? '',
    widthMm: asText(item.widthMm),
    heightMm: asText(item.heightMm),
    publishAt: toLocalInput(item.publishAt),
    hideAt: toLocalInput(item.hideAt),
  };
};

/** Returns the field that is not a number, or the values to send. */
export const toItemValues = (
  form: IShopItemForm
):
  | {
      field:
        | 'price'
        | 'stock'
        | 'weight'
        | 'packages'
        | 'minQuantity'
        | 'priceTiers'
        | 'compareAtPrice'
        | 'lengthMm'
        | 'widthMm'
        | 'heightMm'
        | 'warrantyMonths'
        | 'contentAmount';
    }
  | { values: IShopItemValues } => {
  const isService = form.type === 'service';
  const packages = isService ? toPackages(form.packages, parseMoney) : undefined;
  if (packages === null) return { field: 'packages' };
  // With packages the server takes the price from them.
  const price = packages?.list.length ? null : parseMoney(form.price);
  const stock = parseCount(form.stock);
  const minStock = parseCount(form.minStock);
  const weight = parseCount(form.weight);
  if (price === undefined) return { field: 'price' };
  // Net entry: the net price is kept, the gross price is sent along.
  const netEntry = form.priceInput === 'net' && price !== null;
  const priceNet = netEntry ? parseMoney(form.priceNet) : null;
  if (priceNet === undefined || (netEntry && priceNet === null)) return { field: 'price' };
  if (stock === undefined || minStock === undefined) return { field: 'stock' };
  if (weight === undefined) return { field: 'weight' };
  const compareAtPrice = parseMoney(form.compareAtPrice);
  if (compareAtPrice === undefined) return { field: 'compareAtPrice' };
  const lengthMm = parseCount(form.lengthMm);
  if (lengthMm === undefined) return { field: 'lengthMm' };
  const widthMm = parseCount(form.widthMm);
  if (widthMm === undefined) return { field: 'widthMm' };
  const heightMm = parseCount(form.heightMm);
  if (heightMm === undefined) return { field: 'heightMm' };
  const minQuantity = parseCount(form.minQuantity);
  if (!minQuantity) return { field: 'minQuantity' };
  const priceTiers = form.priceTiers.map(tier => ({
    fromQuantity: parseCount(tier.fromQuantity),
    priceCents: parseMoney(tier.price),
  }));
  if (priceTiers.some(tier => !tier.fromQuantity || !tier.priceCents)) {
    return { field: 'priceTiers' };
  }
  const warrantyMonths = parseCount(form.warrantyMonths);
  if (warrantyMonths === undefined) return { field: 'warrantyMonths' };
  const contentAmount = parseCount(form.contentAmount);
  if (contentAmount === undefined) return { field: 'contentAmount' };
  return {
    values: {
      ...form,
      price,
      priceNet,
      stock,
      minStock,
      weight,
      ean: form.ean.trim(),
      compareAtPrice,
      lengthMm,
      widthMm,
      heightMm,
      warrantyMonths,
      contentAmount,
      minQuantity,
      priceTiers: priceTiers as { fromQuantity: number; priceCents: number }[],
      packages,
      publishAt: fromLocalInput(form.publishAt),
      hideAt: fromLocalInput(form.hideAt),
    },
  };
};

/** Date and time of a scheduled article, for the list. */
export const formatPublishAt = (iso: string, locale: string): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso));
