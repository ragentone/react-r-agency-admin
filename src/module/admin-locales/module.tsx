import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_LOCALES_ROUTE } from './const';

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

