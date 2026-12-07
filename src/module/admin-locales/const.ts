/** Languages and time zone – only `admin:user` (route guard + runtime `adminLocale*`). */
export const ADMIN_LOCALES_ROUTE = '/admin/locales';
export const LOCALES_ADMIN_ROLES = 'admin:user';

/** Default languages of the platform: they cannot be deleted (the runtime enforces it too). */
export const DEFAULT_LOCALE_CODES = ['de', 'en', 'ru'];
