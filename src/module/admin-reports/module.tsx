import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_REPORTS_ROUTE } from './const';

// Own chunk. Backend: runtime shared/report (`adminReport<Name>`, admin only).
const PageAdminReports = lazyPage(
  () => import('./pages/PageAdminReports.tsx').then(m => m.PageAdminReports),
  'PageAdminReports'
);

Core.router.register({
  path: ADMIN_REPORTS_ROUTE,
  target: 'admin',
  page: PageAdminReports,
  meta: { title: 'Admin' },
});
