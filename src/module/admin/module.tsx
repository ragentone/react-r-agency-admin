import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { FileText } from 'lucide-react';

import { ADMIN_PAGES_ROUTE, ADMIN_ROLES, SITE_PAGE_ROUTE } from './const';

// Own chunks. Backend: runtime shared/admin (users / roles) + apps/site-page (pages).
const PageAdminPages = lazyPage(
  () => import('./pages/PageAdminPages.tsx').then(m => m.PageAdminPages),
  'PageAdminPages'
);
// Admin instance: the start page becomes the admin dashboard (non-admins keep the core page).
const PageAdminHome = lazyPage(
  () => import('./pages/PageAdminHome.tsx').then(m => m.PageAdminHome),
  'PageAdminHome'
);
// Public dynamic pages (created in the admin area).
const PageSite = lazyPage(() => import('./pages/PageSite.tsx').then(m => m.PageSite), 'PageSite');

Core.page.setPage('index', PageAdminHome);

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

// Admin area – role management + page builder in the "Administration" group.
Core.menu.register({
  id: 'admin-pages',
  label: 'admin:menu.pagesLabel',
  description: 'admin:menu.pagesDescription',
  icon: FileText,
  to: ADMIN_PAGES_ROUTE,
  section: 'admin',
  roles: ADMIN_ROLES,
  sortOrder: 20,
});
