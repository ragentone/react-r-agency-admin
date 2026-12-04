import type { IShopCategory } from './category.types';
import { SHOP_CATEGORY_MAX_DEPTH } from './const';

/** Where the pointer is on a row: above it, onto it, below it, or on top of its open children. */
export type ShopDropZone = 'before' | 'inside' | 'after' | 'first';

export interface IShopDrop {
  parentId: string | null;
  index: number;
}

const siblingsOf = (all: IShopCategory[], parentId: string | null) =>
  all.filter(item => item.parentId === parentId);

const height = (all: IShopCategory[], id: string): number =>
  1 + Math.max(0, ...siblingsOf(all, id).map(child => height(all, child.id)));

/** The way up from `id` (itself included). */
const chain = (all: IShopCategory[], id: string | null): string[] => {
  const result: string[] = [];
  let current = all.find(item => item.id === id);
  while (current && !result.includes(current.id)) {
    result.push(current.id);
    const parentId: string | null = current.parentId;
    current = all.find(item => item.id === parentId);
  }
  return result;
};

/**
 * New place of `dragId` when dropped on `overId`; null if that is not allowed
 * (onto itself, below itself, too deep) or changes nothing.
 */
export const dropTarget = (
  all: IShopCategory[],
  dragId: string,
  overId: string,
  zone: ShopDropZone
): IShopDrop | null => {
  const drag = all.find(item => item.id === dragId);
  const over = all.find(item => item.id === overId);
  if (!drag || !over || dragId === overId) return null;

  const nested = zone === 'inside' || zone === 'first';
  const parentId = nested ? over.id : over.parentId;
  const above = chain(all, parentId);
  if (above.includes(dragId)) return null;
  if (above.length + height(all, dragId) > SHOP_CATEGORY_MAX_DEPTH) return null;

  const others = siblingsOf(all, parentId).filter(item => item.id !== dragId);
  const at = others.findIndex(item => item.id === overId);
  let index = others.length;
  if (zone === 'first') index = 0;
  if (zone === 'before') index = at;
  if (zone === 'after') index = at + 1;

  const unchanged =
    drag.parentId === parentId &&
    siblingsOf(all, parentId).findIndex(item => item.id === dragId) === index;
  return unchanged ? null : { parentId, index };
};
