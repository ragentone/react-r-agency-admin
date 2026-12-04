import type { IShopBlock, ShopBlockType } from './block.types';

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
  showPrice: true,
  categoryId: null,
  itemIds: [],
  items: [],
  entries: [],
  email: '',
  phone: '',
});

/** Ready-made start page; empty blocks stay invisible in the shop. */
export const templateBlocks = (title: (type: ShopBlockType) => string): IShopBlock[] =>
  (['banner', 'categories', 'items', 'steps', 'references', 'contact'] as const).map(type =>
    newBlock(type, title(type))
  );

/** What the server stores: no preview address, no titles of the articles. */
export const toServerBlock = ({ items: _items, image, ...block }: IShopBlock) => ({
  ...block,
  image: image && { id: image.id, alt: image.alt },
});
