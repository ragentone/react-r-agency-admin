import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { Scale } from 'lucide-react';

import { ADMIN_LEGAL_ROUTE, LEGAL_ADMIN_ROLES } from './const';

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

Core.menu.register({
  id: 'admin-legal',
  label: 'legal:menu.label',
  description: 'legal:menu.description',
  icon: Scale,
  to: ADMIN_LEGAL_ROUTE,
  parent: 'admin-content',
  roles: LEGAL_ADMIN_ROLES,
  sortOrder: 23,
});
