import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopCheckoutSetup, IShopPayment, IShopShipping } from './checkout.types';

const RESULT = 'success error field payments shippings';

const ListQuery = parse(`
  query AdminShopCheckoutList {
    adminShopCheckoutList { ${RESULT} }
  }
`);
const PaymentMutation = parse(`
  mutation AdminShopCheckoutPaymentSave($id: ID!, $values: JSON!) {
    adminShopCheckoutPaymentSave(id: $id, values: $values) { ${RESULT} }
  }
`);
const ShippingMutation = parse(`
  mutation AdminShopCheckoutShippingSave($id: ID, $values: JSON!) {
    adminShopCheckoutShippingSave(id: $id, values: $values) { ${RESULT} }
  }
`);

const setup = (raw: IRaw): IShopCheckoutSetup => ({
  payments: raw.payments as IShopPayment[],
  shippings: raw.shippings as IShopShipping[],
});

export const ShopCheckoutApi = {
  list: () => run(ListQuery, 'adminShopCheckoutList', setup),
  savePayment: (id: string, values: Record<string, unknown>) =>
    run(PaymentMutation, 'adminShopCheckoutPaymentSave', setup, { id, values }),
  saveShipping: (id: string | null, values: Record<string, unknown>) =>
    run(ShippingMutation, 'adminShopCheckoutShippingSave', setup, { id, values }),
};
