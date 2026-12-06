export type ShopAudience = 'b2c' | 'b2b';

export interface IShopChannel {
  id: string;
  name: string;
  slug: string;
  /** null = whole category tree. */
  rootCategoryId: string | null;
  active: boolean;
  isDefault: boolean;
  audience: ShopAudience;
  /** Standard payment and shipping method (among the offered ones); null = none. */
  defaultPaymentId: string | null;
  defaultShippingId: string | null;
  defaultCountry: string;
  defaultLanguage: string;
  defaultCurrency: string;
  /** Offered lists. */
  paymentIds: string[];
  shippingIds: string[];
  countries: string[];
  languages: string[];
  currencies: string[];
}
export type IShopChannelValues = Omit<IShopChannel, 'id' | 'isDefault'>;
