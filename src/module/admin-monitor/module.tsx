import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_MONITOR_ROUTE } from './const';

// Own chunk. Backend: runtime shared/monitor (`adminMonitorSnapshot`, admin only).
const PageAdminMonitor = lazyPage(
  () => import('./pages/PageAdminMonitor.tsx').then(m => m.PageAdminMonitor),
  'PageAdminMonitor'
);

Core.router.register({
  path: ADMIN_MONITOR_ROUTE,
  target: 'admin',
  page: PageAdminMonitor,
  meta: { title: 'Admin' },
});

