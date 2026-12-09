import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components';
import { ADMIN_ROLES } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React from 'react';

import { PluginDetailPage } from '../components/PluginDetailPage';

/** `/admin/plugins/:pluginId`: one plugin with all its actions (own chunk). */
export const PageAdminPluginDetail: React.FC = () => {
  const { pluginId } = useParams({ strict: false }) as { pluginId?: string };
  return (
    <RoleGate
      roles={ADMIN_ROLES}
      fallback={
        <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
          <AdminNoAccess />
        </RoutePage>
      }
    >
      <PluginDetailPage pluginId={pluginId ?? ''} />
    </RoleGate>
  );
};
