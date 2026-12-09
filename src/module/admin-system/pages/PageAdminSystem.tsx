import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { ADMIN_SCROLL, ADMIN_WIDTH } from '@module/admin/ui/AdminPage';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SystemArea } from '../components/SystemArea';

/** `/admin/system`: version + deploys, server storage (own chunk). */
export const PageAdminSystem: React.FC = () => {
  const { t } = useTranslation('admin-system');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('system.title'),
        description: t('system.subtitle'),
      }}
    >
      <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <SystemArea />
      </RoleGate>
    </RoutePage>
  );
};
