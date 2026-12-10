import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { ADMIN_ROLES, ADMIN_ROUTE } from '@module/admin/const';
import { UsersRound } from 'lucide-react';

// Own chunk. Backend: runtime shared/admin (users / roles).
const PageAdmin = lazyPage(
  () => import('./pages/PageAdmin.tsx').then(m => m.PageAdmin),
  'PageAdmin'
);

Core.router.register({
  path: ADMIN_ROUTE,
  target: 'admin',
  page: PageAdmin,
  meta: { title: 'Admin' },
});

// Admin area – user search, own roles, admins, registration, user tables.
Core.menu.register({
  id: 'admin',
  label: 'admin-user:menu.label',
  description: 'admin-user:menu.description',
  icon: UsersRound,
  to: ADMIN_ROUTE,
  exact: true,
  parent: 'admin-users',
  roles: ADMIN_ROLES,
  sortOrder: 10,
});
