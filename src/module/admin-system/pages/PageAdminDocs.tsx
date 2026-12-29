import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_ROLES } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminDocsArea } from '../docs/components/AdminDocsArea';

/** `/admin/docs`: the runtime Markdown docs (menu „Dokumentation“). */
export const PageAdminDocs: React.FC = () => {
  const { t } = useTranslation('admin-system');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={t('docs.title')}
          description={t('docs.subtitle')}
          width="base"
          className="h-full pb-3 md:gap-4 md:pb-6"
        >
          <AdminDocsArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
