/** Mirrors runtime `types/sale.ts`. Amounts in cents. */
export const SHOP_SALE_STATUSES = ['new', 'in_progress', 'done', 'cancelled'] as const;
export type ShopSaleStatus = (typeof SHOP_SALE_STATUSES)[number];
export const SHOP_SALE_PAYMENT_STATUSES = ['open', 'paid'] as const;
export type ShopSalePaymentStatus = (typeof SHOP_SALE_PAYMENT_STATUSES)[number];
export const SHOP_SALE_DELIVERY_STATUSES = ['open', 'shipped', 'picked_up'] as const;
export type ShopSaleDeliveryStatus = (typeof SHOP_SALE_DELIVERY_STATUSES)[number];

export interface IShopSaleAdminLine {
  title: string;
  variantLabel: string | null;
  quantity: number;
}

export interface IShopSaleRow {
  id: string;
  number: string;
  status: ShopSaleStatus;
  paymentStatus: ShopSalePaymentStatus;
  deliveryStatus: ShopSaleDeliveryStatus;
  paymentKind: 'transfer' | 'cash';
  pickup: boolean;
  total: number;
  name: string;
  company: string;
  vatId: string;
  street: string;
  zip: string;
  city: string;
  billingName: string;
  billingStreet: string;
  billingZip: string;
  billingCity: string;
  taxTotal: number;
  taxByRate: { rate: number; taxCents: number }[];
  createdAt: string;
  lines: IShopSaleAdminLine[];
}
