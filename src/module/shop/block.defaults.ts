import type { IShopBlock, IShopBlockEntry, ShopBlockType } from './block.types';

export const newBlock = (type: ShopBlockType, title = ''): IShopBlock => ({
  id: crypto.randomUUID(),
  type,
  active: true,
  title,
  text: '',
  html: '',
  buttonLabel: '',
  buttonLink: '',
  image: null,
  source: 'new',
  count: 4,
  columns: 2,
  width: 'full',
  height: 'low',
  focusX: 'center',
  focusY: 'center',
  showPrice: true,
  categoryId: null,
  itemIds: [],
  items: [],
  entries: [],
  email: '',
  phone: '',
});

/** Ready-made start page; empty blocks stay invisible in the shop. */
export const templateBlocks = (
  title: (type: ShopBlockType) => string,
  steps: IShopBlockEntry[]
): IShopBlock[] =>
  (['banner', 'categories', 'items', 'steps', 'references', 'contact'] as const).map(type => ({
    ...newBlock(type, title(type)),
    entries: type === 'steps' ? steps : [],
  }));

/** What the server stores: no preview address, no titles of the articles. */
export const toServerBlock = (block: IShopBlock) => {
  const { image, ...rest } = block;
  const values: Record<string, unknown> = {
    ...rest,
    image: image && { id: image.id, alt: image.alt },
  };
  delete values.items;
  return values;
};

/** A category page always shows where its article list sits. */
export const withListing = (blocks: IShopBlock[]) =>
  blocks.some(block => block.type === 'listing') ? blocks : [...blocks, newBlock('listing')];
