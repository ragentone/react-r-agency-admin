import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { ADMIN_ROLES } from '@module/admin/const';
import { FileText } from 'lucide-react';

import { SitePageMenuLoader } from './components/SitePageMenuLoader';
import { ADMIN_PAGES_ROUTE, SITE_PAGE_ROUTE } from './const';

// Own chunks. Backend: runtime apps/site-page (dynamic pages + blocks).
const PageAdminPages = lazyPage(
  () => import('./pages/PageAdminPages').then(m => m.PageAdminPages),
  'PageAdminPages'
);
// Public dynamic pages (created in the admin area).
const PageSite = lazyPage(() => import('./pages/PageSite').then(m => m.PageSite), 'PageSite');

// `admin` target → `_admin` layout route: guests go to login, non-admins back home.
Core.router.register({
  path: ADMIN_PAGES_ROUTE,
  target: 'admin',
  page: PageAdminPages,
  meta: { title: 'Admin' },
});

// Public: published pages for everybody, drafts only for `admin:user` (preview + edit).
Core.router.register({
  path: SITE_PAGE_ROUTE,
  target: 'index',
  page: PageSite,
  meta: { title: 'Page' },
});

// Admin area – page builder in the "Administration" group.
Core.menu.register({
  id: 'admin-pages',
  label: 'admin-site:menu.pagesLabel',
  description: 'admin-site:menu.pagesDescription',
  icon: FileText,
  to: ADMIN_PAGES_ROUTE,
  parent: 'admin-content',
  roles: ADMIN_ROLES,
  sortOrder: 20,
});

// Loads the published pages into the "Pages" group of the main menu (renders nothing).
Core.extension.add({ component: SitePageMenuLoader, sortOrder: 220 });
