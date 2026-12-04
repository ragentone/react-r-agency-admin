export interface IShopChannel {
  id: string;
  name: string;
  slug: string;
  /** null = whole category tree. */
  rootCategoryId: string | null;
  active: boolean;
  isDefault: boolean;
}
export type IShopChannelValues = Omit<IShopChannel, 'id' | 'isDefault'>;
