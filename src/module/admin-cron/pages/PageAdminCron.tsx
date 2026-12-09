import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React from 'react';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { CronArea } from '../components/CronArea';
import { ADMIN_CRON_ROLES } from '../const';

/** `/admin/cron`: scheduled jobs, state and manual run (own chunk). */
export const PageAdminCron: React.FC = () => (
  <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
    <RoleGate roles={ADMIN_CRON_ROLES} fallback={<AdminNoAccess />}>
      <CronArea />
    </RoleGate>
  </RoutePage>
);
