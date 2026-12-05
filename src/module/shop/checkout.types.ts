/** Mirrors runtime `types/checkout.ts`. Cents in the API, euros in the form. */
export const SHOP_PAYMENT_KINDS = ['transfer', 'cash'] as const;
export type ShopPaymentKind = (typeof SHOP_PAYMENT_KINDS)[number];

export const SHOP_CHECKOUT_LIMITS = { name: 60, text: 300 } as const;

export interface IShopPayment {
  id: string;
  kind: ShopPaymentKind;
  name: string;
  description: string;
  active: boolean;
  position: number;
}

export interface IShopShipping {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  freeFromCents: number | null;
  deliveryTime: string;
  pickup: boolean;
  paymentKinds: ShopPaymentKind[];
  active: boolean;
  position: number;
}

export interface IShopCheckoutSetup {
  payments: IShopPayment[];
  shippings: IShopShipping[];
}
