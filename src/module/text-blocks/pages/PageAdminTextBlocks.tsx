import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { TextBlockArea } from '../components/TextBlockArea';
import { TEXT_BLOCKS_ADMIN_ROLES } from '../const';

/** `/admin/text-blocks`: texts used across the apps, per language. */
export const PageAdminTextBlocks: React.FC = () => {
  const { t } = useTranslation('text-blocks');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={TEXT_BLOCKS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <TextBlockArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
