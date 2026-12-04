import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopItemSummary } from './item.types';

const SearchQuery = parse(`
  query AdminShopSearch($values: JSON!) {
    adminShopSearch(values: $values) { success error items categories }
  }
`);

export interface IShopSearchCategory {
  id: string;
  name: string;
  parentId: string | null;
}

export interface IShopSearchResult {
  items: IShopItemSummary[];
  categories: IShopSearchCategory[];
}

export const ShopSearchApi = {
  search: (q: string) =>
    run(
      SearchQuery,
      'adminShopSearch',
      raw => ({
        items: raw.items as IShopItemSummary[],
        categories: raw.categories as IShopSearchCategory[],
      }),
      { values: { q } }
    ),
};
