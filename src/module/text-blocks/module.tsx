import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_TEXT_BLOCKS_ROUTE } from './const';

// Own chunk. Backend: runtime shared/text-block (`adminTextBlock*`).
const PageAdminTextBlocks = lazyPage(
  () => import('./pages/PageAdminTextBlocks.tsx').then(m => m.PageAdminTextBlocks),
  'PageAdminTextBlocks'
);

Core.router.register({
  path: ADMIN_TEXT_BLOCKS_ROUTE,
  target: 'admin',
  page: PageAdminTextBlocks,
  meta: { title: 'Textbausteine' },
});

