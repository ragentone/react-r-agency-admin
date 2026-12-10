/** Dynamic pages of the admin area (own route + menu entry). */
export const ADMIN_PAGES_ROUTE = '/admin/pages';

/** Public route of a dynamic page – same slug rule as the backend (runtime apps/site-page). */
export const SITE_PAGE_ROUTE = '/site/$slug';
export const sitePagePath = (slug: string) =>
  SITE_PAGE_ROUTE.replace('$slug', encodeURIComponent(slug));

/** Limits – same as the backend (`SITE_PAGE_*`). */
export const SITE_PAGE_TITLE_MAX = 150;
export const SITE_PAGE_SLUG_MAX = 80;
export const SITE_PAGE_SUMMARY_MAX = 300;
export const SITE_PAGE_SEO_CANONICAL_MAX = 300;
/** Visible characters of the content (the backend limits raw HTML to 200 000). */
export const SITE_PAGE_CONTENT_MAX = 50000;
export const SITE_PAGE_MENU_ORDER_MIN = -9999;
export const SITE_PAGE_MENU_ORDER_MAX = 9999;
/** Main menu: own section for the published pages (between "Apps" and "User"). */
export const SITE_PAGE_MENU_SECTION = 'pages';
export const SITE_PAGE_MENU_SECTION_ORDER = 50;
export const SITE_PAGE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
