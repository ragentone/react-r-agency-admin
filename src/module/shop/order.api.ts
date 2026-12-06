import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopOrderRow, ShopOrderStatus } from './order.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopOfferOrders($status: String, $payment: String) {
    adminShopOfferOrders(status: $status, payment: $payment) { ${RESULT} orders }
  }
`);
const StatusMutation = parse(`
  mutation AdminShopOfferOrderStatus($orderId: ID!, $status: String!) {
    adminShopOfferOrderStatus(orderId: $orderId, status: $status) { ${RESULT} }
  }
`);

export const ShopOrderApi = {
  /** Server-side filter; a missing field means no filter. */
  list: (filter: { status?: string; payment?: string } = {}) =>
    run(ListQuery, 'adminShopOfferOrders', raw => raw.orders as IShopOrderRow[], filter),
  setStatus: (orderId: string, status: ShopOrderStatus) =>
    run(StatusMutation, 'adminShopOfferOrderStatus', () => null, { orderId, status }),
};
