import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { ADMIN_DOCS_ROUTE, ADMIN_SYSTEM_ROUTE } from '@module/admin/const';

// Own chunks. Backend: runtime shared/system and the runtime docs.
const PageAdminSystem = lazyPage(
  () => import('./pages/PageAdminSystem.tsx').then(m => m.PageAdminSystem),
  'PageAdminSystem'
);
const PageAdminDocs = lazyPage(
  () => import('./pages/PageAdminDocs.tsx').then(m => m.PageAdminDocs),
  'PageAdminDocs'
);

Core.router.register({
  path: ADMIN_SYSTEM_ROUTE,
  target: 'admin',
  page: PageAdminSystem,
  meta: { title: 'Admin' },
});

Core.router.register({
  path: ADMIN_DOCS_ROUTE,
  target: 'admin',
  page: PageAdminDocs,
  meta: { title: 'Admin' },
});

// Admin area – runtime docs (Markdown) in the "Administration" group.
