import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopOfferAdmin } from './offer.types';

const RESULT = 'success error field';

const GetQuery = parse(`
  query AdminShopOfferGet($requestId: ID!) {
    adminShopOfferGet(requestId: $requestId) { ${RESULT} offer }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopOfferSave($requestId: ID!, $values: JSON!) {
    adminShopOfferSave(requestId: $requestId, values: $values) { ${RESULT} }
  }
`);
const SendMutation = parse(`
  mutation AdminShopOfferSend($requestId: ID!) {
    adminShopOfferSend(requestId: $requestId) { ${RESULT} }
  }
`);
const WithdrawMutation = parse(`
  mutation AdminShopOfferWithdraw($requestId: ID!) {
    adminShopOfferWithdraw(requestId: $requestId) { ${RESULT} }
  }
`);
const PaymentMutation = parse(`
  mutation AdminShopOrderPayment($orderId: ID!, $status: String!) {
    adminShopOrderPayment(orderId: $orderId, status: $status) { ${RESULT} }
  }
`);

export const ShopOfferApi = {
  get: (requestId: string) =>
    run(GetQuery, 'adminShopOfferGet', raw => raw.offer as IShopOfferAdmin | null, { requestId }),
  save: (requestId: string, values: Record<string, unknown>) =>
    run(SaveMutation, 'adminShopOfferSave', () => null, { requestId, values }),
  send: (requestId: string) => run(SendMutation, 'adminShopOfferSend', () => null, { requestId }),
  withdraw: (requestId: string) =>
    run(WithdrawMutation, 'adminShopOfferWithdraw', () => null, { requestId }),
  payment: (orderId: string, status: string) =>
    run(PaymentMutation, 'adminShopOrderPayment', () => null, { orderId, status }),
};
