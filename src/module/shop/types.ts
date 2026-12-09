import type { SHOP_SETTING_LIMITS } from './const';

export type ShopSettingField = keyof typeof SHOP_SETTING_LIMITS;
export type ShopTaxMode = 'small_business' | 'vat';
export type IShopSettings = Record<ShopSettingField, string> & {
  taxMode: ShopTaxMode;
  releaseStockOnCancel: boolean;
  openCartAfterAdd: boolean;
};

export interface IShopTaxRate {
  id: string;
  name: string;
  /** Hundredths of a percent: 1900 = 19 %. */
  rate: number;
  isDefault: boolean;
}
export type IShopTaxValues = Omit<IShopTaxRate, 'id'>;

export type ShopNumberKey = 'item' | 'request' | 'offer' | 'order' | 'customer' | 'invoice' | 'delivery';

export interface IShopNumberRange {
  key: ShopNumberKey;
  prefix: string;
  digits: number;
  withYear: boolean;
  next: number;
  issued: number;
}
export type IShopNumberValues = Pick<IShopNumberRange, 'prefix' | 'digits' | 'withYear' | 'next'>;

export interface IShopOverview {
  settings: IShopSettings;
  taxRates: IShopTaxRate[];
  numberRanges: IShopNumberRange[];
}

export interface IShopResult<T> {
  ok: boolean;
  data?: T;
  /** Translation key (`shop:error.*`). */
  error?: string;
  field?: string | null;
}

export type ShopTab = 'general' | 'taxes' | 'numbers';
