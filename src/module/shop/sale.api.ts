import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopSaleRow } from './sale.types';

const RESULT = 'success error field sales';

const ListQuery = parse(`
  query AdminShopSaleList(
    $status: String
    $payment: String
    $delivery: String
    $sortBy: String
    $sortDir: String
    $page: Int
    $pageSize: Int
    $search: String
  ) {
    adminShopSaleList(
      status: $status
      payment: $payment
      delivery: $delivery
      sortBy: $sortBy
      sortDir: $sortDir
      page: $page
      pageSize: $pageSize
      search: $search
    ) { ${RESULT} total }
  }
`);
const UpdateMutation = parse(`
  mutation AdminShopSaleUpdate($id: ID!, $field: String!, $value: String!) {
    adminShopSaleUpdate(id: $id, field: $field, value: $value) { ${RESULT} }
  }
`);

export interface IShopInvoiceFile {
  number: string;
  pdf: string;
}

const InvoiceQuery = parse(`
  query AdminShopSaleInvoice($id: String!) {
    adminShopSaleInvoice(id: $id) { success error field invoice }
  }
`);

const sales = (raw: IRaw) => raw.sales as IShopSaleRow[];

/** Server-side filter; a missing field means no filter. */
export type IShopSaleFilter = {
  status?: string;
  payment?: string;
  delivery?: string;
  sortBy?: string;
  sortDir?: string;
  page?: string;
  pageSize?: string;
  search?: string;
};

export const ShopSaleApi = {
  list: ({ page, pageSize, ...filter }: IShopSaleFilter = {}) =>
    run(
      ListQuery,
      'adminShopSaleList',
      raw => ({ rows: sales(raw), total: Number(raw.total ?? 0) }),
      { ...filter, page: Number(page ?? 1), pageSize: Number(pageSize ?? 25) }
    ),
  invoice: (id: string) =>
    run(InvoiceQuery, 'adminShopSaleInvoice', raw => raw.invoice as IShopInvoiceFile, { id }),
  update: (id: string, field: 'status' | 'payment' | 'delivery', value: string) =>
    run(UpdateMutation, 'adminShopSaleUpdate', sales, { id, field, value }),
};
