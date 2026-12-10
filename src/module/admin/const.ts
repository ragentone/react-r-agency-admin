/** Admin area – full page, only `admin:user` (route guard `_admin` + backend). */
export const ADMIN_ROUTE = '/admin';
/** Version, deploys, server storage (runtime shared/system). */
export const ADMIN_SYSTEM_ROUTE = '/admin/system';
/** Runtime Markdown docs (`docs/` of the runtime, GraphQL `adminSystemDocsList`). */
export const ADMIN_DOCS_ROUTE = '/admin/docs';
/** Installed plugins and plugin ZIP upload (runtime shared/plugin). */
export const ADMIN_PLUGINS_ROUTE = '/admin/plugins';
/** One plugin: details, deploy, activation, download, code, delete. */
export const ADMIN_PLUGIN_ROUTE = '/admin/plugins/$pluginId';
export const adminPluginPath = (pluginId: string) =>
  ADMIN_PLUGIN_ROUTE.replace('$pluginId', encodeURIComponent(pluginId));
/** localStorage key of the last system tab – the admin home sets it to open a tab directly. */
export const ADMIN_SYSTEM_VIEW_KEY = 'admin-system-view';
/** Who may use it – same check as the backend (`@GraphqlAuth({ role: 'admin:user' })`). */
export const ADMIN_ROLES = 'admin:user';

export const ROLE_ADMIN = 'admin:user';
export const ROLE_DEFAULT = 'default:user';

export const ADMIN_SEARCH_LIMIT = 30;
/** Admin list (super administrator): page size of the infinite scroll. */
export const ADMIN_LIST_LIMIT = 25;
/** Users are only loaded via the search – from this many characters on. */
export const ADMIN_SEARCH_MIN = 2;
export const ADMIN_SEARCH_DEBOUNCE = 300;

/**
 * Display only – the backend enforces the same rules:
 * other users → `default:user`, own account → `admin:user` + `default:user`.
 */
export const protectedRolesFor = (self: boolean): string[] =>
  self ? [ROLE_ADMIN, ROLE_DEFAULT] : [ROLE_DEFAULT];
