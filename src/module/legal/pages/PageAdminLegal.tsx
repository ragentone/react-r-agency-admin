import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { LegalArea } from '../components/LegalArea';
import { LEGAL_ADMIN_ROLES } from '../const';

/** `/admin/legal`: impressum, terms and privacy, per language. */
export const PageAdminLegal: React.FC = () => {
  const { t } = useTranslation('legal');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={LEGAL_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <LegalArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
