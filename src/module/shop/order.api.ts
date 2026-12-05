import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopOrderRow, ShopOrderStatus } from './order.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopOfferOrders {
    adminShopOfferOrders { ${RESULT} orders }
  }
`);
const StatusMutation = parse(`
  mutation AdminShopOfferOrderStatus($orderId: ID!, $status: String!) {
    adminShopOfferOrderStatus(orderId: $orderId, status: $status) { ${RESULT} }
  }
`);

export const ShopOrderApi = {
  list: () => run(ListQuery, 'adminShopOfferOrders', raw => raw.orders as IShopOrderRow[]),
  setStatus: (orderId: string, status: ShopOrderStatus) =>
    run(StatusMutation, 'adminShopOfferOrderStatus', () => null, { orderId, status }),
};
