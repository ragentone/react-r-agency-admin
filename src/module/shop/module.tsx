import './menu.ts';

import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import {
  ADMIN_SHOP_CATEGORIES_ROUTE,
  ADMIN_SHOP_CATEGORY_PAGE_ROUTE,
  ADMIN_SHOP_CHANNEL_PAGE_ROUTE,
  ADMIN_SHOP_CHANNELS_ROUTE,
  ADMIN_SHOP_CHECKOUT_ROUTE,
  ADMIN_SHOP_CUSTOMERS_ROUTE,
  ADMIN_SHOP_FIELDS_ROUTE,
  ADMIN_SHOP_FLOW_PAGE_ROUTE,
  ADMIN_SHOP_FLOWS_ROUTE,
  ADMIN_SHOP_HOME_ROUTE,
  ADMIN_SHOP_ITEMS_ROUTE,
  ADMIN_SHOP_MAILS_ROUTE,
  ADMIN_SHOP_MEDIA_ROUTE,
  ADMIN_SHOP_ORDERS_ROUTE,
  ADMIN_SHOP_PAGES_ROUTE,
  ADMIN_SHOP_REFERENCES_ROUTE,
  ADMIN_SHOP_ROUTE,
  ADMIN_SHOP_VARIANTS_ROUTE,
  SHOP_ADMIN_ROLE,
} from './const';

// Own chunk. Backend: runtime apps/shop (`adminShop*`).
const PageAdminShop = lazyPage(
  () => import('./pages/PageAdminShop.tsx').then(m => m.PageAdminShop),
  'PageAdminShop'
);

const PageAdminShopCategories = lazyPage(
  () => import('./pages/PageAdminShopCategories.tsx').then(m => m.PageAdminShopCategories),
  'PageAdminShopCategories'
);

const PageAdminShopChannelPage = lazyPage(
  () => import('./pages/PageAdminShopChannelPage.tsx').then(m => m.PageAdminShopChannelPage),
  'PageAdminShopChannelPage'
);

const PageAdminShopChannels = lazyPage(
  () => import('./pages/PageAdminShopChannels.tsx').then(m => m.PageAdminShopChannels),
  'PageAdminShopChannels'
);

const PageAdminShopFields = lazyPage(
  () => import('./pages/PageAdminShopFields.tsx').then(m => m.PageAdminShopFields),
  'PageAdminShopFields'
);

const PageAdminShopMedia = lazyPage(
  () => import('./pages/PageAdminShopMedia.tsx').then(m => m.PageAdminShopMedia),
  'PageAdminShopMedia'
);

const PageAdminShopVariants = lazyPage(
  () => import('./pages/PageAdminShopVariants.tsx').then(m => m.PageAdminShopVariants),
  'PageAdminShopVariants'
);

const PageAdminShopReferences = lazyPage(
  () => import('./pages/PageAdminShopReferences.tsx').then(m => m.PageAdminShopReferences),
  'PageAdminShopReferences'
);

const PageAdminShopHome = lazyPage(
  () => import('./pages/PageAdminShopHome.tsx').then(m => m.PageAdminShopHome),
  'PageAdminShopHome'
);

const PageAdminShopCategoryPage = lazyPage(
  () => import('./pages/PageAdminShopCategoryPage.tsx').then(m => m.PageAdminShopCategoryPage),
  'PageAdminShopCategoryPage'
);

const PageAdminShopCustomers = lazyPage(
  () => import('./pages/PageAdminShopCustomers.tsx').then(m => m.PageAdminShopCustomers),
  'PageAdminShopCustomers'
);

const PageAdminShopOrders = lazyPage(
  () => import('./pages/PageAdminShopOrders.tsx').then(m => m.PageAdminShopOrders),
  'PageAdminShopOrders'
);

const PageAdminShopCheckout = lazyPage(
  () => import('./pages/PageAdminShopCheckout.tsx').then(m => m.PageAdminShopCheckout),
  'PageAdminShopCheckout'
);

const PageAdminShopPages = lazyPage(
  () => import('./pages/PageAdminShopPages.tsx').then(m => m.PageAdminShopPages),
  'PageAdminShopPages'
);

const PageAdminShopItems = lazyPage(
  () => import('./pages/PageAdminShopItems.tsx').then(m => m.PageAdminShopItems),
  'PageAdminShopItems'
);

Core.router.register({
  path: ADMIN_SHOP_ROUTE,
  target: 'admin',
  page: PageAdminShop,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CATEGORIES_ROUTE,
  target: 'admin',
  page: PageAdminShopCategories,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CHANNEL_PAGE_ROUTE,
  target: 'admin',
  page: PageAdminShopChannelPage,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CHANNELS_ROUTE,
  target: 'admin',
  page: PageAdminShopChannels,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_ITEMS_ROUTE,
  target: 'admin',
  page: PageAdminShopItems,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_FIELDS_ROUTE,
  target: 'admin',
  page: PageAdminShopFields,
  meta: { title: 'Shop' },
});
Core.router.register({
  path: ADMIN_SHOP_MEDIA_ROUTE,
  target: 'admin',
  page: PageAdminShopMedia,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_VARIANTS_ROUTE,
  target: 'admin',
  page: PageAdminShopVariants,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_REFERENCES_ROUTE,
  target: 'admin',
  page: PageAdminShopReferences,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_HOME_ROUTE,
  target: 'admin',
  page: PageAdminShopHome,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CATEGORY_PAGE_ROUTE,
  target: 'admin',
  page: PageAdminShopCategoryPage,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_ORDERS_ROUTE,
  target: 'admin',
  page: PageAdminShopOrders,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CUSTOMERS_ROUTE,
  target: 'admin',
  page: PageAdminShopCustomers,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_CHECKOUT_ROUTE,
  target: 'admin',
  page: PageAdminShopCheckout,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_PAGES_ROUTE,
  target: 'admin',
  page: PageAdminShopPages,
  meta: { title: 'Shop' },
});

Core.roles.registerGroup('shop', { label: 'shop:roles.group', sortOrder: 50 });
Core.roles.register({
  role: SHOP_ADMIN_ROLE,
  label: 'shop:roles.admin.label',
  description: 'shop:roles.admin.description',
  group: 'shop',
});

const PageAdminShopFlows = lazyPage(
  () => import('./pages/PageAdminShopFlows.tsx').then(m => m.PageAdminShopFlows),
  'PageAdminShopFlows'
);

const PageAdminShopFlow = lazyPage(
  () => import('./pages/PageAdminShopFlow.tsx').then(m => m.PageAdminShopFlow),
  'PageAdminShopFlow'
);

Core.router.register({
  path: ADMIN_SHOP_FLOWS_ROUTE,
  target: 'admin',
  page: PageAdminShopFlows,
  meta: { title: 'Shop' },
});

Core.router.register({
  path: ADMIN_SHOP_FLOW_PAGE_ROUTE,
  target: 'admin',
  page: PageAdminShopFlow,
  meta: { title: 'Shop' },
});

const PageAdminShopMails = lazyPage(
  () => import('./pages/PageAdminShopMails.tsx').then(m => m.PageAdminShopMails),
  'PageAdminShopMails'
);

Core.router.register({
  path: ADMIN_SHOP_MAILS_ROUTE,
  target: 'admin',
  page: PageAdminShopMails,
  meta: { title: 'Shop' },
});
