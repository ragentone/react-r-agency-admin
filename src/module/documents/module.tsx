import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';

import { ADMIN_DOCUMENT_TEMPLATE_ROUTE, ADMIN_DOCUMENT_TEMPLATES_ROUTE, ADMIN_DOCUMENTS_ROUTE } from './const';

// Own chunk. Backend: runtime shared/documents (`adminDocument*`, `adminDocumentTemplate*`).
const PageAdminDocuments = lazyPage(
  () => import('./pages/PageAdminDocuments.tsx').then(m => m.PageAdminDocuments),
  'PageAdminDocuments'
);
const PageAdminDocumentTemplates = lazyPage(
  () => import('./pages/PageAdminDocumentTemplates.tsx').then(m => m.PageAdminDocumentTemplates),
  'PageAdminDocumentTemplates'
);
const PageAdminDocumentTemplate = lazyPage(
  () => import('./pages/PageAdminDocumentTemplate.tsx').then(m => m.PageAdminDocumentTemplate),
  'PageAdminDocumentTemplate'
);

Core.router.register({ path: ADMIN_DOCUMENTS_ROUTE, target: 'admin', page: PageAdminDocuments, meta: { title: 'Dokumente' } });
Core.router.register({ path: ADMIN_DOCUMENT_TEMPLATES_ROUTE, target: 'admin', page: PageAdminDocumentTemplates, meta: { title: 'Vorlagen' } });
Core.router.register({ path: ADMIN_DOCUMENT_TEMPLATE_ROUTE, target: 'admin', page: PageAdminDocumentTemplate, meta: { title: 'Vorlage' } });
