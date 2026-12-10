import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { Workflow } from 'lucide-react';

import { FLOW_EDIT_ROUTE, FLOW_ROLES, FLOW_ROUTE } from './const';

// Own chunks. Backend: runtime `shared/flow` (`adminFlow*`).
const PageAdminFlows = lazyPage(
  () => import('./pages/PageAdminFlows.tsx').then(m => m.PageAdminFlows),
  'PageAdminFlows'
);
const PageAdminFlow = lazyPage(
  () => import('./pages/PageAdminFlow.tsx').then(m => m.PageAdminFlow),
  'PageAdminFlow'
);

Core.router.register({
  path: FLOW_ROUTE,
  target: 'admin',
  page: PageAdminFlows,
  meta: { title: 'Admin' },
});
Core.router.register({
  path: FLOW_EDIT_ROUTE,
  target: 'admin',
  page: PageAdminFlow,
  meta: { title: 'Admin' },
});

Core.menu.register({
  id: 'admin-flow',
  label: 'flow:menu.label',
  description: 'flow:menu.description',
  icon: Workflow,
  to: FLOW_ROUTE,
  parent: 'admin-automation',
  roles: FLOW_ROLES,
  sortOrder: 10,
});
