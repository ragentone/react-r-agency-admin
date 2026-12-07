import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopCustomerDetail, IShopCustomerRow } from './customer.types';

const RESULT = 'success error field';

const SaveMutation = parse(`
  mutation AdminShopCustomerSave($id: ID!, $values: JSON!) {
    adminShopCustomerSave(id: $id, values: $values) { ${RESULT} }
  }
`);

const ListQuery = parse(`
  query AdminShopCustomerList($search: String, $page: Int, $pageSize: Int) {
    adminShopCustomerList(search: $search, page: $page, pageSize: $pageSize) { ${RESULT} customers total }
  }
`);
const GetQuery = parse(`
  query AdminShopCustomerGet($id: ID!) {
    adminShopCustomerGet(id: $id) { ${RESULT} customer }
  }
`);

/** Customers of the shop (`adminShopCustomer<Name>`). */
export const ShopCustomerApi = {
  list: (page: number, size: number, search: string) =>
    run(
      ListQuery,
      'adminShopCustomerList',
      raw => ({ rows: (raw.customers ?? []) as IShopCustomerRow[], total: Number(raw.total ?? 0) }),
      { page, pageSize: size, search: search || null }
    ),
  save: (id: string, values: { name: string; phone: string }) =>
    run(SaveMutation, 'adminShopCustomerSave', () => ({}), { id, values }),
  get: (id: string) =>
    run(GetQuery, 'adminShopCustomerGet', raw => raw.customer as IShopCustomerDetail, { id }),
};
