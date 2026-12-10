import { AdminTabsPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_MAILER_TAB_KEY } from '../const';
import { MailerConfig } from './MailerConfig';
import { MailerTemplates } from './MailerTemplates';

/** Zentraler Mailer: Tabs „Konfiguration“ und „Vorlagen“. The last tab is kept per device. */
export const MailerArea: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  return (
    <AdminTabsPage
      label={t('tabs.label')}
      storageKey={ADMIN_MAILER_TAB_KEY}
      panel={false}
      fill={true}
      tabs={[
        { value: 'config', label: t('tabs.config'), content: <MailerConfig /> },
        { value: 'templates', label: t('tabs.templates'), content: <MailerTemplates /> },
      ]}
    />
  );
};
