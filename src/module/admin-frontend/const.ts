/** Logo and subtitle of the start page – `admin:user` only (route guard + runtime `adminBrand*`). */
export const ADMIN_FRONTEND_ROUTE = '/admin/frontend';
export const ADMIN_FRONTEND_ROLES = 'admin:user';
/** Same as the runtime (`shared/brand/types.ts`). */
export const BRAND_TITLE_MAX = 120;
export const BRAND_SUBTITLE_MAX = 120;
export const BRAND_LOGO_MAX_MB = 2;
export const BRAND_LOGO_ACCEPT = 'image/png,image/jpeg,image/webp,image/svg+xml';
export const BRAND_NAME_MAX = 120;
export const BRAND_MAINTENANCE_TEXT_MAX = 255;
export const ADMIN_FRONTEND_INSTANCE_ROUTE = '/admin/frontend/$instanceKey';
/** The domain is the key of an instance. */
export const adminFrontendPath = (key: string) =>
  ADMIN_FRONTEND_INSTANCE_ROUTE.replace('$instanceKey', encodeURIComponent(key));
