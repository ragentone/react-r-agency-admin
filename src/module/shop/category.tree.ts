import type { IShopCategory, IShopCategoryBranch, IShopCategoryNode } from './category.types';
import { SHOP_CATEGORY_MAX_DEPTH } from './const';

/** Depth-first list in display order (the server delivers siblings sorted). */
export const flattenCategories = (
  all: IShopCategory[],
  parentId: string | null = null,
  depth = 0
): IShopCategoryNode[] => {
  const siblings = all.filter(item => item.parentId === parentId);
  return siblings.flatMap((category, index) => [
    { category, depth, first: index === 0, last: index === siblings.length - 1 },
    ...flattenCategories(all, category.id, depth + 1),
  ]);
};

const levels = (all: IShopCategory[], id: string): number =>
  1 + Math.max(0, ...all.filter(item => item.parentId === id).map(c => levels(all, c.id)));

/** Possible parents of `id` (null = new category): not itself, not below it, not too deep. */
export const parentOptions = (all: IShopCategory[], id: string | null): IShopCategoryNode[] => {
  const own = new Set(id ? [id, ...flattenCategories(all, id).map(n => n.category.id)] : []);
  const height = id ? levels(all, id) : 1;
  return flattenCategories(all).filter(
    node => !own.has(node.category.id) && node.depth + 1 + height <= SHOP_CATEGORY_MAX_DEPTH
  );
};

/** The same list as a nested tree (for the Shopware-like category view). */
export const buildTree = (
  all: IShopCategory[],
  parentId: string | null = null,
  depth = 0
): IShopCategoryBranch[] => {
  const siblings = all.filter(item => item.parentId === parentId);
  return siblings.map((category, index) => ({
    category,
    depth,
    first: index === 0,
    last: index === siblings.length - 1,
    children: buildTree(all, category.id, depth + 1),
  }));
};

/** Branches whose name matches, together with the way down to them. */
export const filterTree = (tree: IShopCategoryBranch[], query: string): IShopCategoryBranch[] => {
  const needle = query.trim().toLocaleLowerCase();
  if (!needle) return tree;
  return tree.flatMap(branch => {
    const children = filterTree(branch.children, needle);
    const hit = branch.category.name.toLocaleLowerCase().includes(needle);
    return hit || children.length ? [{ ...branch, children }] : [];
  });
};
