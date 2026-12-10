import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { CorePage } from '@core/page/CorePage.tsx';
import { useParams, useRouter } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { MailerTemplateEditor } from '../components/MailerTemplateEditor';
import { ADMIN_MAILER_ROLES, ADMIN_MAILER_ROUTE } from '../const';

/** `/admin/mailer/templates/<mailKey>`: one mail template in its editor page. */
export const PageAdminMailerTemplate: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const router = useRouter();
  const { mailKey } = useParams({ strict: false }) as { mailKey?: string };
  return (
    <CorePage
      flush={true}
      width="base"
      title={mailKey ?? ''}
      backLabel={t('back')}
      onBack={() => void router.navigate({ to: ADMIN_MAILER_ROUTE })}
      className="h-full"
    >
      <RoleGate roles={ADMIN_MAILER_ROLES} fallback={<AdminNoAccess />}>
        <div
          data-slot="admin-mailer-template"
          className="mx-auto flex h-full min-h-0 w-full flex-col gap-4 overflow-hidden p-3 pt-2 pb-0 sm:p-4 sm:pt-2 sm:pb-0 md:gap-6 md:p-6 md:pt-3 md:pb-0"
        >
          {mailKey && <MailerTemplateEditor key={mailKey} mailKey={mailKey} />}
        </div>
      </RoleGate>
    </CorePage>
  );
};
