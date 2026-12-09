import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { MailerArea } from '../components/MailerArea';
import { ADMIN_MAILER_ROLES } from '../const';

/** `/admin/mailer`: zentraler Mailer (Mailvorlagen aller Bereiche). */
export const PageAdminMailer: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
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
      <RoleGate roles={ADMIN_MAILER_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-mailer">
          <MailerArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
