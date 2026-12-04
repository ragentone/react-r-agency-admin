import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopItem, IShopItemFilter, IShopItemSummary, IShopItemValues } from './item.types';

const ListQuery = parse(`
  query AdminShopItemList($values: JSON!) {
    adminShopItemList(values: $values) { success error items total }
  }
`);
const GetQuery = parse(`
  query AdminShopItemGet($id: ID!) {
    adminShopItemGet(id: $id) { success error item }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopItemSave($id: ID, $values: JSON!) {
    adminShopItemSave(id: $id, values: $values) { success error field item }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopItemDelete($id: ID!) {
    adminShopItemDelete(id: $id) { success error }
  }
`);

export interface IShopItemPage {
  items: IShopItemSummary[];
  total: number;
}

const page = (raw: IRaw) => raw as unknown as IShopItemPage;
const item = (raw: IRaw) => raw.item as IShopItem;

export const ShopItemApi = {
  list: (filter: IShopItemFilter, offset: number) =>
    run(ListQuery, 'adminShopItemList', page, { values: { ...filter, offset } }),
  get: (id: string) => run(GetQuery, 'adminShopItemGet', item, { id }),
  save: (id: string | null, values: IShopItemValues) =>
    run(SaveMutation, 'adminShopItemSave', item, { id, values }),
  remove: (id: string) => run(DeleteMutation, 'adminShopItemDelete', () => true, { id }),
};
