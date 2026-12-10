import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { Languages } from 'lucide-react';

import { ADMIN_LOCALES_ROUTE, LOCALES_ADMIN_ROLES } from './const';

// Own chunk. Backend: runtime shared/i18n (`adminLocale*`).
const PageAdminLocales = lazyPage(
  () => import('./pages/PageAdminLocales.tsx').then(m => m.PageAdminLocales),
  'PageAdminLocales'
);

Core.router.register({
  path: ADMIN_LOCALES_ROUTE,
  target: 'admin',
  page: PageAdminLocales,
  meta: { title: 'Locales' },
});

Core.menu.register({
  id: 'admin-locales',
  label: 'admin-locales:menu.label',
  description: 'admin-locales:menu.description',
  icon: Languages,
  to: ADMIN_LOCALES_ROUTE,
  parent: 'admin-ops',
  roles: LOCALES_ADMIN_ROLES,
  sortOrder: 42,
});
