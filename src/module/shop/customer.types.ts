/** One customer in the admin list. */
export interface IShopCustomerRow {
  id: string;
  number: string;
  name: string;
  email: string;
  phone: string;
  /** Logged-in customer (has an account). */
  account: boolean;
  requestCount: number;
  lastRequestAt: string | null;
}

export interface IShopCustomerRequest {
  id: string;
  number: string;
  status: string;
  createdAt: string;
}

export interface IShopCustomerOrder {
  id: string;
  number: string;
  status: string;
  /** Cents. */
  total: number;
  createdAt: string;
}

export interface IShopCustomerDetail extends IShopCustomerRow {
  requests: IShopCustomerRequest[];
  orders: IShopCustomerOrder[];
}
