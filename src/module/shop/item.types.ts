import type { IShopImage } from './image.types';
import type { IShopPackages, IShopPackagesForm } from './package.types';

export const SHOP_ITEM_TYPES = ['service', 'product', 'custom'] as const;
export type ShopItemType = (typeof SHOP_ITEM_TYPES)[number];
export const SHOP_PRICE_MODES = ['fixed', 'from', 'hourly', 'on_request'] as const;
export type ShopPriceMode = (typeof SHOP_PRICE_MODES)[number];
export const SHOP_PRICE_INPUTS = ['gross', 'net'] as const;
/** Which price field was typed last (Shopware keeps it on tax changes). */
export type ShopPriceInput = (typeof SHOP_PRICE_INPUTS)[number];
export const SHOP_CONDITIONS = ['new', 'like_new', 'good', 'used', 'defective'] as const;
export type ShopCondition = (typeof SHOP_CONDITIONS)[number];

export interface IShopItemSummary {
  id: string;
  number: string;
  type: ShopItemType;
  title: string;
  /** Cents. */
  price: number | null;
  priceMode: ShopPriceMode;
  active: boolean;
  stock: number | null;
  /** Low-stock mark: at or below it the flow trigger `stock.low` starts. */
  minStock: number | null;
  /** ISO time or ''. Until then the article is a draft. */
  publishAt: string;
  /** Url of the first image (list only). */
  cover?: string | null;
}

export interface IShopPriceTier {
  fromQuantity: number;
  /** Cents. */
  priceCents: number;
}

export interface IShopPriceTierForm {
  fromQuantity: string;
  price: string;
}

/** How the storefront opens an article from a list. */
export type ShopItemView = 'route' | 'drawer';

export interface IShopItem extends IShopItemSummary {
  slug: string;
  /** Products with variants: also count the article stock. */
  variantStockByItem: boolean;
  shortDescription: string;
  description: string;
  taxRateId: string | null;
  condition: ShopCondition;
  conditionNote: string;
  /** Storefront: opens from a list on its own page or in a drawer. */
  itemView: ShopItemView;
  deliveryTime: string;
  /** Service only: customers may attach files to their request. */
  requestUpload: boolean;
  /** ISO time or ''. The article is hidden again from then on. */
  hideAt: string;
  weight: number | null;
  /** Products: barcode, digits only, '' = none. */
  ean: string;
  lengthMm: number | null;
  widthMm: number | null;
  heightMm: number | null;
  /** Cents; the old price, struck through in the shop. null = none. */
  compareAtPrice: number | null;
  manufacturerName: string;
  manufacturerAddress: string;
  safetyNotice: string;
  warrantyMonths: number | null;
  contentAmount: number | null;
  contentUnit: string;
  mainCategoryId: string | null;
  categoryIds: string[];
  channelIds: string[];
  images: IShopImage[];
  /** PDFs and videos of the article (Mediathek). */
  files?: IShopImage[];
  seoTitle: string;
  seoDescription: string;
  /** Services only. */
  packages?: IShopPackages;
  fieldSetIds?: string[];
  fieldValues?: Record<string, string>;
  minQuantity?: number;
  priceTiers?: IShopPriceTier[];
  priceInput: ShopPriceInput;
  /** Cents, net of VAT; used while priceInput is net. */
  priceNet: number | null;
}

export type IShopItemValues = Omit<IShopItem, 'id' | 'number'>;
/** Form state: numbers stay text while typing. */
export type IShopItemForm = Omit<
  IShopItemValues,
  | 'price'
  | 'stock'
  | 'minStock'
  | 'weight'
  | 'compareAtPrice'
  | 'warrantyMonths'
  | 'contentAmount'
  | 'lengthMm'
  | 'widthMm'
  | 'heightMm'
  | 'packages'
  | 'fieldSetIds'
  | 'fieldValues'
  | 'priceTiers'
  | 'minQuantity'
  | 'priceNet'
  | 'files'
> & {
  packages: IShopPackagesForm;
  fieldSetIds: string[];
  fieldValues: Record<string, string>;
  price: string;
  priceNet: string;
  stock: string;
  minStock: string;
  weight: string;
  compareAtPrice: string;
  warrantyMonths: string;
  contentAmount: string;
  lengthMm: string;
  widthMm: string;
  heightMm: string;
  minQuantity: string;
  priceTiers: IShopPriceTierForm[];
  files: IShopImage[];
};

export interface IShopItemFilter {
  search: string;
  type: ShopItemType | null;
  active: boolean | null;
}
export type ShopItemBulkAction = 'activate' | 'deactivate' | 'addCategory';
export type ShopItemTab = 'general' | 'media' | 'variants' | 'specs' | 'fields' | 'assign' | 'seo';
