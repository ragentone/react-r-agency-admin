import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { DebugReportsArea } from '../components/DebugReportsArea';
import { ADMIN_DEBUG_ROLES } from '../const';

/** `/admin/debug`: stored client debug reports (own chunk). */
export const PageAdminDebug: React.FC = () => {
  const { t } = useTranslation('admin-debug');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_DEBUG_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <DebugReportsArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
