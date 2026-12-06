import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopSaleRow } from './sale.types';

const RESULT = 'success error field sales';

const ListQuery = parse(`
  query AdminShopSaleList($status: String, $payment: String, $delivery: String) {
    adminShopSaleList(status: $status, payment: $payment, delivery: $delivery) { ${RESULT} }
  }
`);
const UpdateMutation = parse(`
  mutation AdminShopSaleUpdate($id: ID!, $field: String!, $value: String!) {
    adminShopSaleUpdate(id: $id, field: $field, value: $value) { ${RESULT} }
  }
`);

const sales = (raw: IRaw) => raw.sales as IShopSaleRow[];

/** Server-side filter; a missing field means no filter. */
export type IShopSaleFilter = {
  status?: string;
  payment?: string;
  delivery?: string;
};

export const ShopSaleApi = {
  list: (filter: IShopSaleFilter = {}) => run(ListQuery, 'adminShopSaleList', sales, filter),
  update: (id: string, field: 'status' | 'payment' | 'delivery', value: string) =>
    run(UpdateMutation, 'adminShopSaleUpdate', sales, { id, field, value }),
};
