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
}
export type IShopChannelValues = Omit<IShopChannel, 'id' | 'isDefault'>;
