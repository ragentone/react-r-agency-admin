import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { FolderTree, Settings, Store } from 'lucide-react';

import {
  ADMIN_SHOP_CATEGORIES_ROUTE,
  ADMIN_SHOP_ROUTE,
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
      id: 'admin-shop-categories',
      label: 'shop:menu.categories.label',
      description: 'shop:menu.categories.description',
      icon: FolderTree,
      to: ADMIN_SHOP_CATEGORIES_ROUTE,
      roles: SHOP_ADMIN_ROLES,
      sortOrder: 1,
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
      sortOrder: 2,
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
