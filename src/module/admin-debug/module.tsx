import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_DEBUG_ROUTE } from './const';

// Own chunk. Backend: runtime shared/debug (`debugReportList`, admin only).
const PageAdminDebug = lazyPage(
  () => import('./pages/PageAdminDebug.tsx').then(m => m.PageAdminDebug),
  'PageAdminDebug'
);

Core.router.register({
  path: ADMIN_DEBUG_ROUTE,
  target: 'admin',
  page: PageAdminDebug,
  meta: { title: 'Admin' },
});

