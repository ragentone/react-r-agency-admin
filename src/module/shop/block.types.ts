import type { IShopImage } from './image.types';

export const SHOP_BLOCK_TYPES = [
  'banner',
  'text',
  'image',
  'items',
  'categories',
  'references',
  'steps',
  'faq',
  'contact',
  'listing',
] as const;
export type ShopBlockType = (typeof SHOP_BLOCK_TYPES)[number];
export const SHOP_ITEM_SOURCES = ['selected', 'new', 'category', 'used'] as const;
export const SHOP_BLOCK_COUNTS = [4, 6, 8] as const;
export const SHOP_BLOCK_LIMITS = {
  blocks: 20,
  items: 8,
  entries: 12,
  title: 120,
  text: 1000,
  link: 300,
  button: 60,
} as const;

export interface IShopBlockEntry {
  title: string;
  text: string;
}

export interface IShopBlock {
  id: string;
  type: ShopBlockType;
  active: boolean;
  title: string;
  text: string;
  html: string;
  buttonLabel: string;
  buttonLink: string;
  image: IShopImage | null;
  source: (typeof SHOP_ITEM_SOURCES)[number];
  count: number;
  columns: 1 | 2;
  /** Banner: edge to edge, or inside the centred column. */
  width: 'full' | 'contained';
  height: 'low' | 'medium' | 'high';
  focusX: 'left' | 'center' | 'right';
  focusY: 'top' | 'center' | 'bottom';
  showPrice: boolean;
  categoryId: string | null;
  itemIds: string[];
  /** Titles of `itemIds`, only for the editor. */
  items: { id: string; title: string }[];
  entries: IShopBlockEntry[];
  email: string;
  phone: string;
}

export interface IShopLayout {
  blocks: IShopBlock[];
  dirty: boolean;
  published: boolean;
}
