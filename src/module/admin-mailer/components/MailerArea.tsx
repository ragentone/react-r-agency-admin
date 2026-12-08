import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { ADMIN_MAILER_TAB_KEY } from '../const';
import { MailerConfig } from './MailerConfig';
import { MailerTemplates } from './MailerTemplates';

type MailerTab = 'config' | 'templates';
const TABS: MailerTab[] = ['config', 'templates'];

/** Last open tab; a template page and back keep it (per device). */
const restore = (): MailerTab => {
  try {
    const value = localStorage.getItem(ADMIN_MAILER_TAB_KEY) as MailerTab | null;
    return value && TABS.includes(value) ? value : 'config';
  } catch {
    return 'config';
  }
};

/** Zentraler Mailer: Tabs „Konfiguration“ und „Vorlagen“. */
export const MailerArea: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const [tab, setTab] = useState<MailerTab>(restore);
  const change = (next: string) => {
    setTab(next as MailerTab);
    try {
      localStorage.setItem(ADMIN_MAILER_TAB_KEY, next);
    } catch {
      // per-device convenience only
    }
  };
  return (
    <Tabs value={tab} onValueChange={change}>
      <AdminTabsBar
        label={t('tabs.label')}
        fill
        tabs={[
          { value: 'config', label: t('tabs.config') },
          { value: 'templates', label: t('tabs.templates') },
        ]}
      />
      <TabsContent value="config" className="mt-4">
        <MailerConfig />
      </TabsContent>
      <TabsContent value="templates" className="mt-4">
        <MailerTemplates />
      </TabsContent>
    </Tabs>
  );
};
