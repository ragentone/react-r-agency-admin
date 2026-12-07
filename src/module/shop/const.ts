import type { CSSProperties } from 'react';

/** Shop admin. Backend: runtime apps/shop (`adminShop*`). */
export const ADMIN_SHOP_ROUTE = '/admin/shop';

export const SHOP_ADMIN_ROLE = 'shop:admin:user';
/** Same check as the runtime. */
export const SHOP_ADMIN_ROLES = 'shop:admin:user || admin:user';

/** Limits – same as the runtime (`apps/shop/types`). */
export const SHOP_SETTING_LIMITS = {
  shopName: 80,
  companyName: 120,
  ownerName: 120,
  street: 120,
  zip: 10,
  city: 80,
  email: 200,
  phone: 40,
  taxNumber: 30,
  vatId: 20,
  bankHolder: 120,
  iban: 42,
  bic: 11,
  taxNote: 300,
} as const;
/** Date and time placeholders; the runtime fills them at send time in Berlin time (types/placeholders.ts). */
export const DATE_PLACEHOLDER_KEYS = [
  'date',
  'date_long',
  'date_short',
  'date_iso',
  'weekday',
  'month',
  'year',
  'time',
  'datetime',
  'datetime_long',
] as const;

/** Placeholders the flow and mail editors offer in their menu (runtime fills them). */
export const PLACEHOLDER_KEYS = [
  'number',
  'name',
  'email',
  'status',
  'total',
  ...DATE_PLACEHOLDER_KEYS,
] as const;

export const SHOP_TAX_NAME_MAX = 40;
export const SHOP_NUMBER_DIGITS = [3, 4, 5, 6, 7, 8] as const;

export const ADMIN_SHOP_CATEGORIES_ROUTE = `${ADMIN_SHOP_ROUTE}/categories`;
export const SHOP_CATEGORY_MAX_DEPTH = 3;
export const SHOP_CATEGORY_LIMITS = {
  name: 80,
  slug: 100,
  seoTitle: 120,
  seoDescription: 320,
} as const;

export const ADMIN_SHOP_CHANNELS_ROUTE = `${ADMIN_SHOP_ROUTE}/channels`;
export const ADMIN_SHOP_CHANNEL_PAGE_ROUTE = `${ADMIN_SHOP_ROUTE}/channels/$channelId`;
export const adminShopChannelPagePath = (channelId: string) =>
  ADMIN_SHOP_CHANNEL_PAGE_ROUTE.replace('$channelId', encodeURIComponent(channelId));
export const SHOP_CHANNEL_LIMITS = { name: 60, slug: 60 } as const;

export const ADMIN_SHOP_FIELDS_ROUTE = `${ADMIN_SHOP_ROUTE}/fields`;
export const ADMIN_SHOP_MEDIA_ROUTE = `${ADMIN_SHOP_ROUTE}/media`;
export const ADMIN_SHOP_VARIANTS_ROUTE = `${ADMIN_SHOP_ROUTE}/variants`;

export const ADMIN_SHOP_REFERENCES_ROUTE = `${ADMIN_SHOP_ROUTE}/references`;
export const ADMIN_SHOP_ORDERS_ROUTE = `${ADMIN_SHOP_ROUTE}/orders`;
export const ADMIN_SHOP_CUSTOMERS_ROUTE = `${ADMIN_SHOP_ROUTE}/customers`;
export const ADMIN_SHOP_CHECKOUT_ROUTE = `${ADMIN_SHOP_ROUTE}/checkout`;

export const ADMIN_SHOP_HOME_ROUTE = `${ADMIN_SHOP_ROUTE}/home`;

export const ADMIN_SHOP_CATEGORY_PAGE_ROUTE = `${ADMIN_SHOP_ROUTE}/layout/$categoryId`;
export const adminShopCategoryPagePath = (categoryId: string) =>
  ADMIN_SHOP_CATEGORY_PAGE_ROUTE.replace('$categoryId', encodeURIComponent(categoryId));

export const ADMIN_SHOP_PAGES_ROUTE = `${ADMIN_SHOP_ROUTE}/pages`;

export const ADMIN_SHOP_ITEMS_ROUTE = `${ADMIN_SHOP_ROUTE}/items`;
export const SHOP_ITEM_LIMITS = {
  title: 120,
  slug: 140,
  shortDescription: 300,
  conditionNote: 500,
  deliveryTime: 60,
  seoTitle: 120,
  seoDescription: 320,
} as const;

/** Order and request details: a right drawer, wider than the default side drawer. */
export const SHOP_DETAIL_DRAWER = {
  style: { '--drawer-content-width': 'min(94dvw, 56rem)' } as CSSProperties,
};

export const ADMIN_SHOP_FLOWS_ROUTE = `${ADMIN_SHOP_ROUTE}/flows`;
export const ADMIN_SHOP_FLOW_PAGE_ROUTE = `${ADMIN_SHOP_ROUTE}/flows/$flowId`;

export const ADMIN_SHOP_MAILS_ROUTE = `${ADMIN_SHOP_ROUTE}/mails`;
export const adminShopFlowPath = (flowId: string) =>
  ADMIN_SHOP_FLOW_PAGE_ROUTE.replace('$flowId', encodeURIComponent(flowId));
