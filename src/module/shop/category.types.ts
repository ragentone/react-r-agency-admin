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

export interface IShopCategoryBranch extends IShopCategoryNode {
  children: IShopCategoryBranch[];
}

/** What a branch of the tree can ask for. */
export interface IShopCategoryActions {
  disabled: boolean;
  onEdit: (category: IShopCategory) => void;
  onAddChild: (parent: IShopCategory) => void;
  onDesign: (category: IShopCategory) => void;
  onMove: (id: string, direction: ShopMoveDirection) => void;
  onPlace: (id: string, drop: { parentId: string | null; index: number }) => void;
}
