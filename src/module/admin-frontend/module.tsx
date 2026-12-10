import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_FRONTEND_ROUTE } from './const';

// Own chunk. Backend: runtime shared/brand (`adminBrand*`).
const PageAdminFrontend = lazyPage(
  () => import('./pages/PageAdminFrontend.tsx').then(m => m.PageAdminFrontend),
  'PageAdminFrontend'
);

Core.router.register({
  path: ADMIN_FRONTEND_ROUTE,
  target: 'admin',
  page: PageAdminFrontend,
  meta: { title: 'Frontend' },
});
