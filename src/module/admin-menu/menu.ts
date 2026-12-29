import { Core } from '@core/core.api.ts';
import {
  ADMIN_DOCS_ROUTE,
  ADMIN_PLUGINS_ROUTE,
  ADMIN_ROLES,
  ADMIN_ROUTE,
  ADMIN_SYSTEM_ROUTE,
} from '@module/admin/const';
import {
  Activity,
  Blocks,
  BookOpen,
  Bug,
  Clock,
  FileText,
  Flag,
  Gamepad2,
  Languages,
  Mail,
  PanelTop,
  Puzzle,
  Scale,
  SearchCheck,
  Server,
  ShieldCheck,
  SquareKanban,
  UsersRound,
  Waypoints,
  Workflow,
} from 'lucide-react';

import { ADMIN_CRON_ROLES, ADMIN_CRON_ROUTE } from '../admin-cron/const';
import { ADMIN_DEBUG_ROLES, ADMIN_DEBUG_ROUTE } from '../admin-debug/const';
import { ADMIN_FRONTEND_ROLES, ADMIN_FRONTEND_ROUTE } from '../admin-frontend/const';
import { ADMIN_KIT_ROLES, ADMIN_KIT_ROUTE } from '../admin-kit/const';
import { ADMIN_LOCALES_ROUTE, LOCALES_ADMIN_ROLES } from '../admin-locales/const';
import { ADMIN_MAILER_ROLES, ADMIN_MAILER_ROUTE } from '../admin-mailer/const';
import { ADMIN_MONITOR_ROLES, ADMIN_MONITOR_ROUTE } from '../admin-monitor/const';
import { ADMIN_PLANNING_ROLES, ADMIN_PLANNING_ROUTE } from '../admin-planning/const';
import { ADMIN_REPORTS_ROLES, ADMIN_REPORTS_ROUTE } from '../admin-reports/const';
import { ADMIN_PAGES_ROUTE } from '../admin-site/const';
import { ADMIN_TURN_ROLES, ADMIN_TURN_ROUTE } from '../admin-turn/const';
import { ADMIN_DOCUMENTS_ROUTE, DOCUMENTS_ADMIN_ROLES } from '../documents/const';
import { FLOW_ROLES, FLOW_ROUTE } from '../flow/const';
import { ADMIN_LEGAL_ROUTE, LEGAL_ADMIN_ROLES } from '../legal/const';
import { ADMIN_MINECRAFT_ROLES, ADMIN_MINECRAFT_ROUTE } from '../minecraft/const';
import { ADMIN_SEO_ROUTE, SEO_ADMIN_ROLES } from '../seo/const';
import { ADMIN_TEXT_BLOCKS_ROUTE, TEXT_BLOCKS_ADMIN_ROLES } from '../text-blocks/const';

/* Planning and tickets: own entry at the top level, above the group. */
Core.menu.register({
  id: 'admin-planning',
  label: 'admin-planning:menu.label',
  description: 'admin-planning:menu.description',
  icon: SquareKanban,
  section: 'admin',
  to: ADMIN_PLANNING_ROUTE,
  roles: ADMIN_PLANNING_ROLES,
  sortOrder: 5,
});

/* Administration menu: one group, the admin pages are its sub entries. */
Core.menu.register({
  id: 'admin-menu',
  label: 'menu:items.administration',
  description: 'menu:items.administrationDescription',
  icon: ShieldCheck,
  section: 'admin',
  sortOrder: 10,
  children: [
    {
      id: 'admin',
      label: 'admin-user:menu.label',
      description: 'admin-user:menu.description',
      icon: UsersRound,
      to: ADMIN_ROUTE,
      exact: true,
      roles: ADMIN_ROLES,
      sortOrder: 10,
    },
    {
      id: 'admin-reports',
      label: 'admin-reports:menu.label',
      description: 'admin-reports:menu.description',
      icon: Flag,
      to: ADMIN_REPORTS_ROUTE,
      roles: ADMIN_REPORTS_ROLES,
      sortOrder: 10,
    },
    {
      id: 'admin-flow',
      label: 'flow:menu.label',
      description: 'flow:menu.description',
      icon: Workflow,
      to: FLOW_ROUTE,
      roles: FLOW_ROLES,
      sortOrder: 10,
    },
    {
      id: 'admin-debug',
      label: 'admin-debug:menu.label',
      description: 'admin-debug:menu.description',
      icon: Bug,
      to: ADMIN_DEBUG_ROUTE,
      roles: ADMIN_DEBUG_ROLES,
      sortOrder: 10,
    },
    {
      id: 'admin-pages',
      label: 'admin-site:menu.pagesLabel',
      description: 'admin-site:menu.pagesDescription',
      icon: FileText,
      to: ADMIN_PAGES_ROUTE,
      roles: ADMIN_ROLES,
      sortOrder: 20,
    },
    {
      id: 'admin-plugins',
      label: 'admin-plugins:menu.pluginsLabel',
      description: 'admin-plugins:menu.pluginsDescription',
      icon: Puzzle,
      to: ADMIN_PLUGINS_ROUTE,
      roles: ADMIN_ROLES,
      sortOrder: 20,
    },
    {
      id: 'admin-cron',
      label: 'admin-cron:menu.label',
      description: 'admin-cron:menu.description',
      icon: Clock,
      to: ADMIN_CRON_ROUTE,
      roles: ADMIN_CRON_ROLES,
      sortOrder: 20,
    },
    {
      id: 'admin-kit',
      label: 'admin-kit:menu.label',
      description: 'admin-kit:menu.description',
      icon: Blocks,
      to: ADMIN_KIT_ROUTE,
      roles: ADMIN_KIT_ROLES,
      sortOrder: 20,
    },
    {
      id: 'admin-frontend',
      label: 'admin-frontend:menu.label',
      description: 'admin-frontend:menu.description',
      icon: PanelTop,
      to: ADMIN_FRONTEND_ROUTE,
      roles: ADMIN_FRONTEND_ROLES,
      sortOrder: 22,
    },
    {
      id: 'admin-text-blocks',
      label: 'text-blocks:menu.label',
      description: 'text-blocks:menu.description',
      icon: FileText,
      to: ADMIN_TEXT_BLOCKS_ROUTE,
      roles: TEXT_BLOCKS_ADMIN_ROLES,
      sortOrder: 21,
    },
    {
      id: 'admin-documents',
      label: 'Dokumente',
      description: 'Dokumente und Vorlagen',
      icon: FileText,
      to: ADMIN_DOCUMENTS_ROUTE,
      roles: DOCUMENTS_ADMIN_ROLES,
      sortOrder: 22,
    },
    {
      id: 'admin-legal',
      label: 'legal:menu.label',
      description: 'legal:menu.description',
      icon: Scale,
      to: ADMIN_LEGAL_ROUTE,
      roles: LEGAL_ADMIN_ROLES,
      sortOrder: 23,
    },
    {
      id: 'admin-seo',
      label: 'seo:menu.label',
      description: 'seo:menu.description',
      icon: SearchCheck,
      to: ADMIN_SEO_ROUTE,
      roles: SEO_ADMIN_ROLES,
      sortOrder: 24,
    },
    {
      id: 'admin-mailer',
      label: 'admin-mailer:menu.label',
      description: 'admin-mailer:menu.description',
      icon: Mail,
      to: ADMIN_MAILER_ROUTE,
      roles: ADMIN_MAILER_ROLES,
      sortOrder: 25,
    },
    {
      id: 'admin-system',
      label: 'admin-system:menu.systemLabel',
      description: 'admin-system:menu.systemDescription',
      icon: Server,
      to: ADMIN_SYSTEM_ROUTE,
      roles: ADMIN_ROLES,
      sortOrder: 40,
    },
    {
      id: 'admin-monitor',
      label: 'admin-monitor:menu.label',
      description: 'admin-monitor:menu.description',
      icon: Activity,
      to: ADMIN_MONITOR_ROUTE,
      roles: ADMIN_MONITOR_ROLES,
      sortOrder: 41,
    },
    {
      id: 'admin-turn',
      label: 'admin-turn:menu.label',
      description: 'admin-turn:menu.description',
      icon: Waypoints,
      to: ADMIN_TURN_ROUTE,
      roles: ADMIN_TURN_ROLES,
      sortOrder: 41.5,
    },
    {
      id: 'admin-locales',
      label: 'admin-locales:menu.label',
      description: 'admin-locales:menu.description',
      icon: Languages,
      to: ADMIN_LOCALES_ROUTE,
      roles: LOCALES_ADMIN_ROLES,
      sortOrder: 42,
    },
    {
      id: 'minecraft',
      label: 'minecraft:menu.label',
      description: 'minecraft:menu.description',
      icon: Gamepad2,
      to: ADMIN_MINECRAFT_ROUTE,
      roles: ADMIN_MINECRAFT_ROLES,
      sortOrder: 43,
    },
    {
      id: 'admin-docs',
      label: 'admin-system:menu.docsLabel',
      description: 'admin-system:menu.docsDescription',
      icon: BookOpen,
      to: ADMIN_DOCS_ROUTE,
      roles: ADMIN_ROLES,
      sortOrder: 50,
    },
  ],
});
