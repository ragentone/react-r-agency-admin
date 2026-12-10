import { Core } from '@core/core.api.ts';
import { CoreVariables } from '@core/core.variables.ts';
import { LinkProvider } from '@core/links/components';
import { LINK_ROUTE } from '@core/links/const.ts';
import { openLinksMenu } from '@core/links/store.ts';
import { MenuLocaleSwitch, MenuThemeSwitch, MenuUserCard } from '@core/menu/components';
import { openMenuSettings } from '@core/menu/settings.store.ts';
import { lazyPage } from '@core/page/lazy.page.ts';
import { PageManager } from '@core/page/page.manager.tsx';
import { Page404, PageIndex } from '@core/pages';
import { ProfileProvider } from '@core/profile/components/ProfileDialogHost.tsx';
import { getProfilePath, PROFILE_ROUTE } from '@core/profile/const.ts';
import { usePwaUpdateAttention } from '@core/pwa/components/use.pwa.update.attention.ts';
import {
  CircleUserRound,
  House,
  Link,
  LogIn,
  LogOut,
  SlidersHorizontal,
  UserCog,
  UserRound,
} from 'lucide-react';
import React from 'react';

// Pages are loaded on demand (own chunks) – only the home page and 404 are in the start bundle.
const PageAccount = lazyPage(
  () => import('./account/pages/PageAccount.tsx').then(m => m.PageAccount),
  'PageAccount'
);
const PageAuth = lazyPage(
  () => import('./auth/pages/PageAuth.tsx').then(m => m.PageAuth),
  'PageAuth'
);
const PageProfile = lazyPage(
  () => import('./profile/pages/PageProfile.tsx').then(m => m.PageProfile),
  'PageProfile'
);
const PageUserConfirm = lazyPage(
  () => import('./auth/pages/PageUserConfirm.tsx').then(m => m.PageUserConfirm),
  'PageUserConfirm'
);
const PageLink = lazyPage(
  () => import('./links/pages/PageLink.tsx').then(m => m.PageLink),
  'PageLink'
);
const PagePasswordCreate = lazyPage(
  () => import('./auth/pages/PagePasswordCreate.tsx').then(m => m.PagePasswordCreate),
  'PagePasswordCreate'
);

Core.page.setPage('index', PageIndex);
Core.page.setPage('404', Page404);
Core.page.setPage('account', PageAccount);
Core.page.setPage('auth', PageAuth);
Core.page.setPage('profile', PageProfile);

const RegisteredProfilePage: React.FC = () => React.createElement(PageManager.getPage('profile'));

Core.router.register({
  path: PROFILE_ROUTE,
  target: 'auth',
  page: () => React.createElement(RegisteredProfilePage),
  meta: { title: 'Profile' },
});

// Confirm link from the "user created" e-mail: /user/confirm?token=… (backend: user.service createConfirmUrl).
Core.router.register({
  path: '/user/confirm',
  page: PageUserConfirm,
  target: 'index',
  async loader({ search }) {
    return search;
  },
});

Core.router.register({
  path: '/user/password/create',
  page: PagePasswordCreate,
  target: 'index',
  async loader({ search }) {
    return search;
  },
});

// Profile dialog host: `?profile=<id>` (masked as /profile/<id>) opens the profile over any page.
Core.provider.add({
  alias: 'profile',
  target: 'route',
  sortOrder: 10,
  config: { provider: ProfileProvider },
});

// ---- Main menu (src/core/menu) – apps add their own entries from `app.tsx`.
Core.menu.register({
  id: 'home',
  label: 'menu:items.home',
  icon: House,
  to: CoreVariables.routePathHome,
  section: 'main',
  exact: true,
  sortOrder: 0,
});

// "User" group – everything around the own account. Other modules add entries with
// `parent: 'user'` (profile, account …). Guests don't see it (no visible children).
// `display: 'drawer'` → one row in the main menu, profile, account … open in the
// bottom drawer (centered) with the user card on top.
Core.menu.register({
  id: 'user',
  label: 'menu:items.user',
  description: 'menu:items.userDescription',
  icon: UserRound,
  section: 'account',
  audience: 'user',
  display: 'inline',
  drawerHeader: MenuUserCard,
  sortOrder: 900,
});

Core.menu.register({
  id: 'profile',
  label: 'menu:items.profile',
  description: 'menu:items.profileDescription',
  icon: CircleUserRound,
  to: ({ user }) => (user?.id ? getProfilePath(user.id) : undefined),
  section: 'account',
  audience: 'user',
  sortOrder: 0,
});

Core.menu.register({
  id: 'account',
  label: 'menu:items.account',
  description: 'menu:items.accountDescription',
  icon: UserCog,
  to: CoreVariables.routePathAccount,
  section: 'account',
  audience: 'user',
  sortOrder: 20,
});

// Logout (last in the user group) – opens the confirm dialog of `AuthProvider`.
Core.menu.register({
  id: 'logout',
  label: 'menu:items.logout',
  description: 'menu:items.logoutDescription',
  icon: LogOut,
  onSelect: () => void Core.events.core.emit('auth:logout:request'),
  section: 'account',
  audience: 'user',
  sortOrder: 1000,
});

Core.menu.register({
  id: 'login',
  label: 'menu:items.login',
  description: 'menu:items.loginDescription',
  icon: LogIn,
  to: CoreVariables.routePathAuth,
  section: 'account',
  audience: 'guest',
  sortOrder: 920,
});

// Settings (language, theme, app update) and links (imprint, terms, privacy): rows of the user
// group. Guests have no user group – they get the same rows next to "Sign in".
const settingsRow = {
  label: 'menu:settings.quick',
  icon: SlidersHorizontal,
  onSelect: openMenuSettings,
  // A waiting app update shows a mark on the row (formerly the dot on the dock button).
  useBadge: () => (usePwaUpdateAttention() ? '•' : null),
};
const linksRow = { label: 'links:menu.title', icon: Link, onSelect: openLinksMenu };

Core.menu.register({
  ...settingsRow,
  id: 'settings',
  parent: 'user',
  audience: 'user',
  sortOrder: 30,
});
Core.menu.register({ ...linksRow, id: 'links', parent: 'user', audience: 'user', sortOrder: 40 });
Core.menu.register({
  ...settingsRow,
  id: 'settings-guest',
  section: 'account',
  audience: 'guest',
  sortOrder: 930,
});
Core.menu.register({
  ...linksRow,
  id: 'links-guest',
  section: 'account',
  audience: 'guest',
  sortOrder: 940,
});

// Content of the settings drawer (opened by the row "Settings").
Core.menu.registerComponent({
  id: 'locale-switch',
  component: MenuLocaleSwitch,
  placement: 'settings',
  sortOrder: 0,
});

Core.menu.registerComponent({
  id: 'theme-switch',
  component: MenuThemeSwitch,
  placement: 'settings',
  sortOrder: 10,
});

// ---- Link manager (src/core/links): links menu via the menu row, content as a regular
// page (`/link/<id>`). Apps register their own links / groups with `Core.links.register(…)`.
// Public route (target `index`) – imprint, terms and privacy must be readable without login.
Core.router.register({
  path: LINK_ROUTE,
  target: 'index',
  page: PageLink,
  meta: { title: 'Links' },
});

Core.provider.add({
  alias: 'links',
  target: 'route',
  sortOrder: 20,
  config: { provider: LinkProvider },
});
