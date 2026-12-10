import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { ADMIN_SCROLL, ADMIN_WIDTH } from '@module/admin/ui/AdminPage';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPagesArea } from '../components/AdminPagesArea';

/** `/admin/pages`: dynamic pages. */
export const PageAdminPages: React.FC = () => {
  const { t } = useTranslation('admin-site');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('pagesArea.title'),
        description: t('pagesArea.subtitle'),
      }}
    >
      <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPagesArea />
      </RoleGate>
    </RoutePage>
  );
};
