export interface IShopImage {
  id: string;
  url: string;
  alt: string;
  /** Only until saved: the file waits on the device, `url` is a local preview. */
  file?: File;
}
export type ShopImageRef = 'item' | 'category' | 'reference' | 'refbefore' | 'refafter' | 'block';
export const SHOP_IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
export const SHOP_IMAGE_MAX_SIZE = 8 * 1024 * 1024;
export const SHOP_ITEM_IMAGE_MAX = 12;
export const SHOP_IMAGE_ALT_MAX = 200;
