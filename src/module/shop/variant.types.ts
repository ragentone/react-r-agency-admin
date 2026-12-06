/** Property groups and variants of the shop admin. Money in cents in the data, euros in the form. */
export interface IShopVariantOption {
  id: string;
  label: string;
  color: string | null;
}

export interface IShopVariantGroup {
  id: string;
  name: string;
  options: IShopVariantOption[];
}

export interface IShopVariantGroupValues {
  name: string;
  options: Array<{ id: string | null; label: string; color: string | null }>;
}

export interface IShopVariantRow {
  id: string;
  key: string;
  number: string;
  /** Cents; null = price of the article. */
  price: number | null;
  /** null = unlimited. */
  stock: number | null;
  active: boolean;
}

export interface IShopItemVariants {
  optionIds: string[];
  variants: IShopVariantRow[];
}

export const SHOP_VARIANT_LIMITS = {
  name: 60,
  groups: 30,
  options: 30,
  groupsPerItem: 3,
  combinations: 50,
} as const;
