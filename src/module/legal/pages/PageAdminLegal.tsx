import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { LegalArea } from '../components/LegalArea';
import { LEGAL_ADMIN_ROLES } from '../const';

/** `/admin/legal`: impressum, terms and privacy, per language. */
export const PageAdminLegal: React.FC = () => {
  const { t } = useTranslation('legal');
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
      <RoleGate roles={LEGAL_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <LegalArea />
      </RoleGate>
    </RoutePage>
  );
};
