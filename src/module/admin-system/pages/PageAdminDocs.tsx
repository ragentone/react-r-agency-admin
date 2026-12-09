import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { ADMIN_SCROLL, ADMIN_WIDTH } from '@module/admin/ui/AdminPage';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminDocsArea } from '../docs/components/AdminDocsArea';

/** `/admin/docs`: the runtime Markdown docs (menu „Dokumentation“). */
export const PageAdminDocs: React.FC = () => {
  const { t } = useTranslation('admin-system');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('docs.title'),
        description: t('docs.subtitle'),
      }}
    >
      <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminDocsArea />
      </RoleGate>
    </RoutePage>
  );
};
