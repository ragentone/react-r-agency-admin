export const SHOP_REQUEST_STATUSES = ['new', 'in_progress', 'done', 'cancelled'] as const;
export type ShopRequestStatus = (typeof SHOP_REQUEST_STATUSES)[number];
export type ShopRequestFilter = 'all' | ShopRequestStatus;

/** One line of the inbox. */
export interface IShopRequestRow {
  id: string;
  number: string;
  status: ShopRequestStatus;
  /** ISO time. */
  createdAt: string;
  /** `YYYY-MM-DD` or ''. */
  wishDate: string;
  customer: string;
  count: number;
}

export interface IShopRequestItem {
  slug: string;
  title: string;
  packageName: string | null;
  lines: { label: string; value: string }[];
  quantity: number;
  /** Guide price per unit in cents, null = only with the offer. */
  estimate: number | null;
}

export interface IShopRequestFile {
  id: string;
  name: string;
  size: number;
  mime: string;
}

export interface IShopRequestDetail extends Omit<IShopRequestRow, 'count'> {
  email: string;
  phone: string;
  message: string;
  items: IShopRequestItem[];
  files: IShopRequestFile[];
}

/** Owner channels of new requests. */
export interface IShopRequestNotify {
  mail: boolean;
  push: boolean;
  inbox: boolean;
}
