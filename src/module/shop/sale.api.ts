import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopSaleRow } from './sale.types';

const RESULT = 'success error field sales';

const ListQuery = parse(`
  query AdminShopSaleList {
    adminShopSaleList { ${RESULT} }
  }
`);
const UpdateMutation = parse(`
  mutation AdminShopSaleUpdate($id: ID!, $field: String!, $value: String!) {
    adminShopSaleUpdate(id: $id, field: $field, value: $value) { ${RESULT} }
  }
`);

const sales = (raw: IRaw) => raw.sales as IShopSaleRow[];

export const ShopSaleApi = {
  list: () => run(ListQuery, 'adminShopSaleList', sales),
  update: (id: string, field: 'status' | 'payment' | 'delivery', value: string) =>
    run(UpdateMutation, 'adminShopSaleUpdate', sales, { id, field, value }),
};
