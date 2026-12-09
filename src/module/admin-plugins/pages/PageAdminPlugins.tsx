import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components';
import { ADMIN_ROLES } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React from 'react';

import { PluginArea } from '../components/PluginArea';

/** `/admin/plugins`: installed plugins and plugin ZIP upload (own chunk). */
export const PageAdminPlugins: React.FC = () => (
  <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
    <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <PluginArea />
    </RoleGate>
  </RoutePage>
);
