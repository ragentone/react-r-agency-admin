import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

// Admin instance: the start page becomes the admin dashboard (non-admins keep the core page).
const PageAdminHome = lazyPage(
  () => import('./pages/PageAdminHome.tsx').then(m => m.PageAdminHome),
  'PageAdminHome'
);

Core.page.setPage('index', PageAdminHome);
