import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { MonitorArea } from '../components/MonitorArea';
import { ADMIN_MONITOR_ROLES } from '../const';

/** `/admin/monitor`: live server monitoring (own chunk). */
export const PageAdminMonitor: React.FC = () => {
  const { t } = useTranslation('admin-monitor');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_MONITOR_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <MonitorArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
