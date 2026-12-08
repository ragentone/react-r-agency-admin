/** Zentraler Mailer im Admin – nur `admin:user` (Route-Guard + Rolle). */
export const ADMIN_MAILER_ROUTE = '/admin/mailer';
export const ADMIN_MAILER_ROLES = 'admin:user';

/** One mail template in its own page: `/admin/mailer/templates/<mailKey>`. */
export const ADMIN_MAILER_TEMPLATE_ROUTE = `${ADMIN_MAILER_ROUTE}/templates/$mailKey`;
export const adminMailerTemplatePath = (mailKey: string) =>
  ADMIN_MAILER_TEMPLATE_ROUTE.replace('$mailKey', encodeURIComponent(mailKey));

/** localStorage key of the last tab of the mailer page (config or templates). */
export const ADMIN_MAILER_TAB_KEY = 'admin-mailer:tab';

/** sessionStorage key of the template list's scroll position. */
export const ADMIN_MAILER_SCROLL_KEY = 'admin-mailer:templates-scroll';
