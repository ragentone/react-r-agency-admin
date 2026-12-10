import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { MinecraftServerList } from '../components/MinecraftServerList';
import { ADMIN_MINECRAFT_ROLES } from '../const';

/** `/admin/minecraft`: Server anlegen, starten, stoppen und überwachen (eigener Chunk). */
export const PageAdminMinecraft: React.FC = () => {
  const { t } = useTranslation('minecraft');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_MINECRAFT_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <MinecraftServerList />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
