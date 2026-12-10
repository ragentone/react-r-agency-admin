import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { ADMIN_DOCS_ROUTE, ADMIN_ROLES, ADMIN_SYSTEM_ROUTE } from '@module/admin/const';
import { BookOpen, Server } from 'lucide-react';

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

Core.menu.register({
  id: 'admin-system',
  label: 'admin-system:menu.systemLabel',
  description: 'admin-system:menu.systemDescription',
  icon: Server,
  to: ADMIN_SYSTEM_ROUTE,
  parent: 'admin-ops',
  roles: ADMIN_ROLES,
  sortOrder: 40,
});

Core.router.register({
  path: ADMIN_DOCS_ROUTE,
  target: 'admin',
  page: PageAdminDocs,
  meta: { title: 'Admin' },
});

// Admin area – runtime docs (Markdown) in the "Administration" group.
Core.menu.register({
  id: 'admin-docs',
  label: 'admin-system:menu.docsLabel',
  description: 'admin-system:menu.docsDescription',
  icon: BookOpen,
  to: ADMIN_DOCS_ROUTE,
  parent: 'admin-ops',
  roles: ADMIN_ROLES,
  sortOrder: 50,
});
