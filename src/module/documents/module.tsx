import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { FileText } from 'lucide-react';

import { ADMIN_DOCUMENTS_ROUTE, DOCUMENTS_ADMIN_ROLES } from './const';

// Own chunk. Backend: runtime shared/documents (`adminDocument*`).
const PageAdminDocuments = lazyPage(
  () => import('./pages/PageAdminDocuments.tsx').then(m => m.PageAdminDocuments),
  'PageAdminDocuments'
);

Core.menu.register({
  id: 'admin-documents',
  label: 'Dokumente',
  description: 'Festgeschriebene Dokumente',
  icon: FileText,
  section: 'admin',
  roles: DOCUMENTS_ADMIN_ROLES,
  sortOrder: 30,
  to: ADMIN_DOCUMENTS_ROUTE,
});

Core.router.register({
  path: ADMIN_DOCUMENTS_ROUTE,
  target: 'admin',
  page: PageAdminDocuments,
  meta: { title: 'Dokumente' },
});
