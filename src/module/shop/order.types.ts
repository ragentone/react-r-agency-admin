import type { ShopPaymentStatus } from './offer.types';

export const SHOP_ORDER_STATUSES = ['accepted', 'in_progress', 'done', 'closed', 'cancelled'] as const;
export type ShopOrderStatus = (typeof SHOP_ORDER_STATUSES)[number];

/** Order line of the admin list; amounts in cents. */
export interface IShopOrderRow {
  id: string;
  number: string;
  status: ShopOrderStatus;
  paymentStatus: ShopPaymentStatus;
  depositAmount: number;
  total: number;
  requestNumber: string;
  customerName: string;
}
