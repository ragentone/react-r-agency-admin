import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SystemArea } from '../components/SystemArea';

/** `/admin/system`: version + deploys, server storage (own chunk). */
export const PageAdminSystem: React.FC = () => {
  const { t } = useTranslation('admin-system');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('system.title')} description={t('system.subtitle')} width="base">
          <SystemArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
