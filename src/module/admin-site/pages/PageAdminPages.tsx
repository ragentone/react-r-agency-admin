import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React from 'react';

import { AdminPagesArea } from '../components/AdminPagesArea';

/** `/admin/pages`: dynamic pages (own chunk). */
export const PageAdminPages: React.FC = () => (
  <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
    <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <AdminPagesArea />
    </RoleGate>
  </RoutePage>
);
