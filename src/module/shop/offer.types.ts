export const SHOP_OFFER_STATUSES = ['draft', 'sent', 'accepted', 'declined'] as const;
export type ShopOfferStatus = (typeof SHOP_OFFER_STATUSES)[number];
export const SHOP_PAYMENT_STATUSES = ['none', 'waiting_deposit', 'deposit_paid', 'paid'] as const;
export type ShopPaymentStatus = (typeof SHOP_PAYMENT_STATUSES)[number];
export const SHOP_DEPOSIT_TYPES = ['none', 'percent', 'amount'] as const;

/** Offer as the admin sees it; prices in cents. */
export interface IShopOfferAdmin {
  id: string;
  number: string;
  status: ShopOfferStatus;
  validUntil: string;
  depositType: (typeof SHOP_DEPOSIT_TYPES)[number];
  depositValue: number;
  shipping: string;
  message: string;
  declineReason: string;
  lines: {
    title: string;
    packageName: string | null;
    details: string;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
  /** Cents of VAT in total; null without VAT. */
  taxCents: number | null;
  deposit: number;
  order: {
    id: string;
    number: string;
    status: string;
    paymentStatus: ShopPaymentStatus;
    depositAmount: number;
  } | null;
  revision: number;
  history: { revision: number; total: number; validUntil: string }[];
}
