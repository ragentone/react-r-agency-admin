import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { ADMIN_WIDTH } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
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
          <Button
            asChild
            variant="ghost"
            size="icon-lg"
            aria-label={t('back')}
            title={t('back')}
            className="shrink-0"
          >
            <Link to={ADMIN_MAILER_ROUTE}>
              <ChevronLeft className="size-5" />
            </Link>
          </Button>
        ),
      }}
    >
      <RoleGate roles={ADMIN_MAILER_ROLES} fallback={<AdminNoAccess />}>
        <div
          data-slot="admin-mailer-template"
          className="mx-auto flex h-full min-h-0 w-full flex-col gap-4 overflow-hidden p-3 pt-2 pb-0 sm:p-4 sm:pt-2 sm:pb-0 md:gap-6 md:p-6 md:pt-3 md:pb-0"
        >
          {mailKey && <MailerTemplateEditor key={mailKey} mailKey={mailKey} />}
        </div>
      </RoleGate>
    </RoutePage>
  );
};
