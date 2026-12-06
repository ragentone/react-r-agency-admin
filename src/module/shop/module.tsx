import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import {
  FolderTree,
  Images,
  LayoutTemplate,
  ListChecks,
  Package,
  RadioTower,
  Receipt,
  Scale,
  Settings,
  SlidersHorizontal,
  Store,
  Truck,
} from 'lucide-react';

import {
  ADMIN_SHOP_CATEGORIES_ROUTE,
  ADMIN_SHOP_CATEGORY_PAGE_ROUTE,
  ADMIN_SHOP_CHANNEL_PAGE_ROUTE,
  ADMIN_SHOP_CHANNELS_ROUTE,
  ADMIN_SHOP_CHECKOUT_ROUTE,
  ADMIN_SHOP_FIELDS_ROUTE,
  ADMIN_SHOP_HOME_ROUTE,
  ADMIN_SHOP_ITEMS_ROUTE,
  ADMIN_SHOP_MEDIA_ROUTE,
  ADMIN_SHOP_ORDERS_ROUTE,
  ADMIN_SHOP_PAGES_ROUTE,
  ADMIN_SHOP_REFERENCES_ROUTE,
  ADMIN_SHOP_ROUTE,
  ADMIN_SHOP_VARIANTS_ROUTE,
  SHOP_ADMIN_ROLE,
  SHOP_ADMIN_ROLES,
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

/* One menu entry; the pages are its sub entries. */
Core.menu.register({
  id: 'admin-shop',
  label: 'shop:menu.label',
  description: 'shop:menu.description',
  icon: Store,
  section: 'admin',
  roles: SHOP_ADMIN_ROLES,
  sortOrder: 24,
  children: [
    {
      id: 'admin-shop-orders',
      label: 'shop:menu.orders.label',
      description: 'shop:menu.orders.description',
      icon: Receipt,
      to: ADMIN_SHOP_ORDERS_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 0.5,
    },
    {
      id: 'admin-shop-checkout',
      label: 'shop:menu.checkout.label',
      description: 'shop:menu.checkout.description',
      icon: Truck,
      to: ADMIN_SHOP_CHECKOUT_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 0.6,
    },
    {
      id: 'admin-shop-items',
      label: 'shop:menu.items.label',
      description: 'shop:menu.items.description',
      icon: Package,
      to: ADMIN_SHOP_ITEMS_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 1,
    },
    {
      id: 'admin-shop-categories',
      label: 'shop:menu.categories.label',
      description: 'shop:menu.categories.description',
      icon: FolderTree,
      to: ADMIN_SHOP_CATEGORIES_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 2,
    },
    {
      id: 'admin-shop-channels',
      label: 'shop:menu.channels.label',
      description: 'shop:menu.channels.description',
      icon: RadioTower,
      to: ADMIN_SHOP_CHANNELS_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 3,
    },
    {
      id: 'admin-shop-fields',
      label: 'shop:menu.fields.label',
      description: 'shop:menu.fields.description',
      icon: ListChecks,
      to: ADMIN_SHOP_FIELDS_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 4,
    },
    {
      id: 'admin-shop-media',
      label: 'shop:menu.media.label',
      description: 'shop:menu.media.description',
      icon: Images,
      to: ADMIN_SHOP_MEDIA_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 4.2,
    },
    {
      id: 'admin-shop-variants',
      label: 'shop:menu.variants.label',
      description: 'shop:menu.variants.description',
      icon: SlidersHorizontal,
      to: ADMIN_SHOP_VARIANTS_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 4.5,
    },
    {
      id: 'admin-shop-references',
      label: 'shop:menu.references.label',
      description: 'shop:menu.references.description',
      icon: Images,
      to: ADMIN_SHOP_REFERENCES_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 5,
    },
    {
      id: 'admin-shop-home',
      label: 'shop:menu.home.label',
      description: 'shop:menu.home.description',
      icon: LayoutTemplate,
      to: ADMIN_SHOP_HOME_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 6,
    },
    {
      id: 'admin-shop-pages',
      label: 'shop:menu.pages.label',
      description: 'shop:menu.pages.description',
      icon: Scale,
      to: ADMIN_SHOP_PAGES_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 7,
    },
    {
      id: 'admin-shop-settings',
      label: 'shop:menu.settings.label',
      description: 'shop:menu.settings.description',
      icon: Settings,
      to: ADMIN_SHOP_ROUTE,
      // Would otherwise be active on every sub page.
      exact: true,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 8,
    },
  ],
});

Core.roles.registerGroup('shop', { label: 'shop:roles.group', sortOrder: 50 });
Core.roles.register({
  role: SHOP_ADMIN_ROLE,
  label: 'shop:roles.admin.label',
  description: 'shop:roles.admin.description',
  group: 'shop',
});
