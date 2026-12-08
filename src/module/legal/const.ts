/** Legal pages – only `admin:user`. Stored in the runtime table `legal_page`. */
export const ADMIN_LEGAL_ROUTE = '/admin/legal';
export const LEGAL_ADMIN_ROLES = 'admin:user';

export const LEGAL_SLUG_MAX = 60;
export const LEGAL_NAME_MAX = 150;
export const LEGAL_TITLE_MAX = 150;
/** Mirrors the runtime list: these slugs would clash with app routes or link ids. */
export const LEGAL_RESERVED_SLUGS = [
  'admin', 'api', 'link', 'links', 'login', 'logout', 'profile', 'register', 'search', 'settings',
  'share', 'shop', 'site', 'static', 'assets', 'legal', 'new', 'edit', 'undefined', 'null',
];

/** Link key of a page from its name: lowercase, umlauts spelled out, dashes between words. Length is checked by the caller. */
export const legalSlugFromName = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
