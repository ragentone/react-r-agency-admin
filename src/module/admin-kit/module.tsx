import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { Blocks } from 'lucide-react';

import { ADMIN_KIT_ROLES, ADMIN_KIT_ROUTE } from './const';

// Own chunk. Frontend only: shows every block of `src/ui/admin-kit` with sample data.
const PageAdminKit = lazyPage(
  () => import('./pages/PageAdminKit.tsx').then(m => m.PageAdminKit),
  'PageAdminKit'
);

Core.router.register({
  path: ADMIN_KIT_ROUTE,
  target: 'admin',
  page: PageAdminKit,
  meta: { title: 'Admin' },
});

Core.menu.register({
  id: 'admin-kit',
  label: 'admin-kit:menu.label',
  description: 'admin-kit:menu.description',
  icon: Blocks,
  to: ADMIN_KIT_ROUTE,
  parent: 'admin-dev',
  roles: ADMIN_KIT_ROLES,
  sortOrder: 20,
});
