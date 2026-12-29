import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_PLANNING_ROUTE } from './const';

// Own chunk. Backend: runtime shared/dev-plan (`adminDevTicket<Name>`, `adminDevPlan<Name>`).
const PageAdminPlanning = lazyPage(
  () => import('./pages/PageAdminPlanning.tsx').then(m => m.PageAdminPlanning),
  'PageAdminPlanning'
);

Core.router.register({
  path: ADMIN_PLANNING_ROUTE,
  target: 'admin',
  page: PageAdminPlanning,
  meta: { title: 'Admin' },
});
