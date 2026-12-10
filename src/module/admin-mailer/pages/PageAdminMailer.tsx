import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { MailerArea } from '../components/MailerArea';
import { ADMIN_MAILER_ROLES } from '../const';

/** `/admin/mailer`: zentraler Mailer (Mailvorlagen aller Bereiche). */
export const PageAdminMailer: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_MAILER_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <MailerArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
