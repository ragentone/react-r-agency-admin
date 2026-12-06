import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopOrderRow, ShopOrderStatus } from './order.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopOfferOrders(
    $status: String
    $payment: String
    $sortBy: String
    $sortDir: String
    $page: Int
    $pageSize: Int
    $search: String
  ) {
    adminShopOfferOrders(
      status: $status
      payment: $payment
      sortBy: $sortBy
      sortDir: $sortDir
      page: $page
      pageSize: $pageSize
      search: $search
    ) { ${RESULT} orders total }
  }
`);
const StatusMutation = parse(`
  mutation AdminShopOfferOrderStatus($orderId: ID!, $status: String!) {
    adminShopOfferOrderStatus(orderId: $orderId, status: $status) { ${RESULT} }
  }
`);

export const ShopOrderApi = {
  /** Server-side filter; a missing field means no filter. */
  list: ({
    page,
    pageSize,
    ...filter
  }: { status?: string; payment?: string; sortBy?: string; sortDir?: string; page?: string; pageSize?: string; search?: string } = {}) =>
    run(
      ListQuery,
      'adminShopOfferOrders',
      raw => ({ rows: raw.orders as IShopOrderRow[], total: Number(raw.total ?? 0) }),
      { ...filter, page: Number(page ?? 1), pageSize: Number(pageSize ?? 25) }
    ),
  setStatus: (orderId: string, status: ShopOrderStatus) =>
    run(StatusMutation, 'adminShopOfferOrderStatus', () => null, { orderId, status }),
};
