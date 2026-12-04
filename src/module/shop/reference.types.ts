import type { IShopImage } from './image.types';

export const SHOP_REFERENCE_LIMITS = { title: 120, slug: 140, items: 10, images: 12 } as const;

export interface IShopReference {
  id: string;
  title: string;
  slug: string;
  description: string;
  categoryId: string | null;
  consent: boolean;
  active: boolean;
  featured: boolean;
  items: { id: string; title: string }[];
  images: IShopImage[];
  before: IShopImage[];
  after: IShopImage[];
}

export type IShopReferenceForm = Omit<IShopReference, 'id'>;
export type IShopReferenceValues = Omit<IShopReferenceForm, 'items'> & { itemIds: string[] };
