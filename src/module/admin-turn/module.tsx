import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_TURN_ROUTE } from './const';

// Own chunk. Backend: runtime shared/peer/turn (`adminTurnStatus`, admin only).
const PageAdminTurn = lazyPage(
  () => import('./pages/PageAdminTurn.tsx').then(m => m.PageAdminTurn),
  'PageAdminTurn'
);

Core.router.register({
  path: ADMIN_TURN_ROUTE,
  target: 'admin',
  page: PageAdminTurn,
  meta: { title: 'Admin' },
});
