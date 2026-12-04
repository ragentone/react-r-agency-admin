import { parse } from 'graphql';

import { type IRaw, run } from './api.run';

export const SHOP_PAGE_KEYS = ['imprint', 'privacy', 'terms', 'withdrawal', 'shipping'] as const;
export type ShopPageKey = (typeof SHOP_PAGE_KEYS)[number];

export interface IShopPages {
  pages: { key: ShopPageKey; content: string }[];
  indexing: boolean;
}

const RESULT = 'success error field pages indexing';

const ListQuery = parse(`
  query AdminShopPageList {
    adminShopPageList { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopPageSave($key: String!, $content: String!) {
    adminShopPageSave(key: $key, content: $content) { ${RESULT} }
  }
`);
const IndexingMutation = parse(`
  mutation AdminShopPageIndexing($indexing: Boolean!) {
    adminShopPageIndexing(indexing: $indexing) { ${RESULT} }
  }
`);

const pages = (raw: IRaw) => ({ pages: raw.pages, indexing: raw.indexing === true }) as IShopPages;

export const ShopPageApi = {
  list: () => run(ListQuery, 'adminShopPageList', pages),
  save: (key: ShopPageKey, content: string) =>
    run(SaveMutation, 'adminShopPageSave', pages, { key, content }),
  indexing: (indexing: boolean) =>
    run(IndexingMutation, 'adminShopPageIndexing', pages, { indexing }),
};
