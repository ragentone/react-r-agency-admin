import type { ShopPriceMode } from './item.types';

export const SHOP_PACKAGE_LIMITS = {
  packages: 3,
  features: 20,
  name: 40,
  feature: 80,
  value: 60,
} as const;

export interface IShopPackage {
  id?: string;
  name: string;
  /** Cents; null = on request. */
  price: number | null;
  priceMode: ShopPriceMode;
  deliveryTime: string;
  recommended: boolean;
  /** One entry per feature: null = not included, '' = included, else a text. */
  values: (string | null)[];
}

export interface IShopPackages {
  features: string[];
  list: IShopPackage[];
}

/** Form state: the price stays text while typing, `key` identifies unsaved packages. */
export type IShopPackageForm = Omit<IShopPackage, 'price'> & { key: string; price: string };

export interface IShopPackagesForm {
  features: string[];
  list: IShopPackageForm[];
}
