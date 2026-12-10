import { Core } from '@core/core.api.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { ADMIN_PLUGIN_ROUTE, ADMIN_PLUGINS_ROUTE } from '@module/admin/const';

// Own chunks. Backend: runtime shared/plugin.
const PageAdminPlugins = lazyPage(
  () => import('./pages/PageAdminPlugins.tsx').then(m => m.PageAdminPlugins),
  'PageAdminPlugins'
);
const PageAdminPluginDetail = lazyPage(
  () => import('./pages/PageAdminPluginDetail.tsx').then(m => m.PageAdminPluginDetail),
  'PageAdminPluginDetail'
);

// Public: published pages for everybody, drafts only for `admin:user` (preview + edit).
Core.router.register({
  path: ADMIN_PLUGINS_ROUTE,
  target: 'admin',
  page: PageAdminPlugins,
  meta: { title: 'Admin' },
});

Core.router.register({
  path: ADMIN_PLUGIN_ROUTE,
  target: 'admin',
  page: PageAdminPluginDetail,
  meta: { title: 'Admin' },
});

// Admin area – installed plugins and plugin ZIP upload.
