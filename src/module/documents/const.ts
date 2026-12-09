/** Documents admin: `/admin/dokumente` (Dokumente) and `/admin/dokumente/vorlagen` (Vorlagen). */
export const ADMIN_DOCUMENTS_ROUTE = '/admin/dokumente';
export const ADMIN_DOCUMENT_TEMPLATES_ROUTE = `${ADMIN_DOCUMENTS_ROUTE}/vorlagen`;
export const ADMIN_DOCUMENT_TEMPLATE_ROUTE = `${ADMIN_DOCUMENT_TEMPLATES_ROUTE}/$key`;
export const documentTemplatePath = (key: string) =>
  `${ADMIN_DOCUMENT_TEMPLATES_ROUTE}/${encodeURIComponent(key)}`;
export const DOCUMENTS_ADMIN_ROLES = 'admin:user';

/** sessionStorage key of the template list's scroll position. */
export const ADMIN_DOCUMENTS_SCROLL_KEY = 'admin-documents:templates-scroll';
