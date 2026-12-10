import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { Mail } from 'lucide-react';

import { ADMIN_MAILER_ROLES, ADMIN_MAILER_ROUTE, ADMIN_MAILER_TEMPLATE_ROUTE } from './const';

// Own chunk. Zentrale Stelle für alle Mailvorlagen im Admin.
const PageAdminMailer = lazyPage(
  () => import('./pages/PageAdminMailer.tsx').then(m => m.PageAdminMailer),
  'PageAdminMailer'
);

Core.router.register({
  path: ADMIN_MAILER_ROUTE,
  target: 'admin',
  page: PageAdminMailer,
  meta: { title: 'Admin' },
});

// Eine Mailvorlage: eigene Seite statt Drawer.
const PageAdminMailerTemplate = lazyPage(
  () => import('./pages/PageAdminMailerTemplate.tsx').then(m => m.PageAdminMailerTemplate),
  'PageAdminMailerTemplate'
);

Core.router.register({
  path: ADMIN_MAILER_TEMPLATE_ROUTE,
  target: 'admin',
  page: PageAdminMailerTemplate,
  meta: { title: 'Admin' },
});

Core.menu.register({
  id: 'admin-mailer',
  label: 'admin-mailer:menu.label',
  description: 'admin-mailer:menu.description',
  icon: Mail,
  to: ADMIN_MAILER_ROUTE,
  parent: 'admin-content',
  roles: ADMIN_MAILER_ROLES,
  sortOrder: 25,
});
