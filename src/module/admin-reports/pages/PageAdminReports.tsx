import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { ReportsArea } from '../components/ReportsArea';
import { ADMIN_REPORTS_ROLES } from '../const';

/** `/admin/reports`: reported users, decide and pause (own chunk). */
export const PageAdminReports: React.FC = () => {
  const { t } = useTranslation('admin-reports');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_REPORTS_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <ReportsArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
