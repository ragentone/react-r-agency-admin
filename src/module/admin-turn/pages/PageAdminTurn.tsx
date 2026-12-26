import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { TurnArea } from '../components/TurnArea';
import { ADMIN_TURN_ROLES } from '../const';

/** `/admin/turn`: STUN / TURN server for calls (own chunk). */
export const PageAdminTurn: React.FC = () => {
  const { t } = useTranslation('admin-turn');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_TURN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <TurnArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
