import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { FlowArea } from '../components/FlowArea';
import { FLOW_ROLES } from '../const';

/** `/admin/flows`: all flows (own chunk). */
export const PageAdminFlows: React.FC = () => {
  const { t } = useTranslation('flow');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={FLOW_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <FlowArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
