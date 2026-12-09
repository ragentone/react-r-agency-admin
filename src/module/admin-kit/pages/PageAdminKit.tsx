import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import React from 'react';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { KitPreviewArea } from '../components/KitPreviewArea';
import { ADMIN_KIT_ROLES } from '../const';

/** `/admin/kit`: every block of the admin kit with sample data (own chunk). */
export const PageAdminKit: React.FC = () => (
  // The page brings its own fixed header and footer (`AdminPage`): no padding, no scroll here.
  <RoutePage width="100%" scrollable={false} classes={{ scroll: 'p-0 bg-background' }}>
    <RoleGate roles={ADMIN_KIT_ROLES} fallback={<AdminNoAccess />}>
      <KitPreviewArea />
    </RoleGate>
  </RoutePage>
);
