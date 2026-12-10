import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_LEGAL_ROUTE } from './const';

// Own chunk. Pages: runtime shared/legal (table legal_page).
const PageAdminLegal = lazyPage(
  () => import('./pages/PageAdminLegal.tsx').then(m => m.PageAdminLegal),
  'PageAdminLegal'
);

Core.router.register({
  path: ADMIN_LEGAL_ROUTE,
  target: 'admin',
  page: PageAdminLegal,
  meta: { title: 'Rechtstexte' },
});

