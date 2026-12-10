import { Core } from '@core/core.api.ts';
import { Code, Layers, Server, UsersRound, Workflow } from 'lucide-react';

/*
 * Admin main menu – groups. The entries of the admin modules point to one of these
 * via `parent` (instead of a flat `section: 'admin'`), so the menu shows five
 * collapsible groups. A group only shows while one of its entries is visible.
 */

Core.menu.register({
  id: 'admin-content',
  label: 'admin-menu:groups.content',
  description: 'admin-menu:groups.contentDescription',
  icon: Layers,
  section: 'admin',
  sortOrder: 10,
});

Core.menu.register({
  id: 'admin-users',
  label: 'admin-menu:groups.users',
  description: 'admin-menu:groups.usersDescription',
  icon: UsersRound,
  section: 'admin',
  sortOrder: 20,
});

Core.menu.register({
  id: 'admin-automation',
  label: 'admin-menu:groups.automation',
  description: 'admin-menu:groups.automationDescription',
  icon: Workflow,
  section: 'admin',
  sortOrder: 30,
});

Core.menu.register({
  id: 'admin-ops',
  label: 'admin-menu:groups.ops',
  description: 'admin-menu:groups.opsDescription',
  icon: Server,
  section: 'admin',
  sortOrder: 40,
});

Core.menu.register({
  id: 'admin-dev',
  label: 'admin-menu:groups.dev',
  description: 'admin-menu:groups.devDescription',
  icon: Code,
  section: 'admin',
  sortOrder: 50,
});
