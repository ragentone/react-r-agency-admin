import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { MailerTemplateEditor } from '../components/MailerTemplateEditor';
import { ADMIN_MAILER_ROLES, ADMIN_MAILER_ROUTE } from '../const';

/** `/admin/mailer/templates/<mailKey>`: one mail template in its editor page. */
export const PageAdminMailerTemplate: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const { mailKey } = useParams({ strict: false }) as { mailKey?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={false}
      classes={{ scroll: 'p-0 bg-background' }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: mailKey ?? '',
        leading: (
          <Button asChild variant="ghost" size="icon-lg" aria-label={t('back')} title={t('back')} className="shrink-0">
            <Link to={ADMIN_MAILER_ROUTE}>
              <ChevronLeft className="size-5" />
            </Link>
          </Button>
        ),
      }}
    >
      <RoleGate roles={ADMIN_MAILER_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-mailer-template" className="h-full min-h-0 overflow-hidden pb-0 pt-2 sm:pb-0 sm:pt-2 md:pb-0 md:pt-3">
          {mailKey && <MailerTemplateEditor key={mailKey} mailKey={mailKey} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
