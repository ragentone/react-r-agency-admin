import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_SCROLL, ADMIN_WIDTH } from '@module/admin/ui/AdminPage';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { FlowArea } from '../components/FlowArea';
import { FLOW_ROLES } from '../const';

/** `/admin/flows`: all flows (own chunk). */
export const PageAdminFlows: React.FC = () => {
  const { t } = useTranslation('flow');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('title'),
        description: t('subtitle'),
      }}
    >
      <RoleGate roles={FLOW_ROLES} fallback={<AdminNoAccess />}>
        <FlowArea />
      </RoleGate>
    </RoutePage>
  );
};
