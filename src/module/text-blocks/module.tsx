import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { FileText } from 'lucide-react';

import { ADMIN_TEXT_BLOCKS_ROUTE, TEXT_BLOCKS_ADMIN_ROLES } from './const';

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

Core.menu.register({
  id: 'admin-text-blocks',
  label: 'text-blocks:menu.label',
  description: 'text-blocks:menu.description',
  icon: FileText,
  to: ADMIN_TEXT_BLOCKS_ROUTE,
  parent: 'admin-content',
  roles: TEXT_BLOCKS_ADMIN_ROLES,
  sortOrder: 21,
});
