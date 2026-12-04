import type { IShopImage } from './image.types';

export interface IShopCategory {
  id: string;
  parentId: string | null;
  name: string;
  slug: string;
  /** HTML of the editor. */
  description: string;
  active: boolean;
  position: number;
  images: IShopImage[];
  seoTitle: string;
  seoDescription: string;
}
export type IShopCategoryValues = Omit<IShopCategory, 'id' | 'position'>;
export type ShopMoveDirection = 'up' | 'down';

/** One line of the flattened tree. */
export interface IShopCategoryNode {
  category: IShopCategory;
  depth: number;
  first: boolean;
  last: boolean;
}
