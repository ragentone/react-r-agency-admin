import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailSettingsApi } from '../settings.api';

/** Prüft die SMTP-Verbindung und verschickt auf Wunsch eine Testmail. */
export const MailerSmtpCard: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const [check, setCheck] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState<string | null>(null);

  const runCheck = async () => {
    const result = await MailSettingsApi.smtpCheck();
    const reason = !result.error || result.error === 'unknown' ? t('config.smtpNoAnswer') : result.error;
    setCheck(result.success ? t('config.smtpOk') : `${t('config.smtpFailed')} ${reason}`);
  };

  const sendTest = async () => {
    const result = await MailSettingsApi.test(email);
    setSent(result.success ? t('config.testSent') : t('config.testFailed'));
  };

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/50 bg-white p-4">
      <h2 className="text-base font-semibold">{t('config.smtpTitle')}</h2>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button variant="outline" onClick={runCheck}>
          {t('config.smtpCheck')}
        </Button>
        {check && <span className="text-muted-foreground text-sm">{check}</span>}
      </div>

      <h2 className="text-base font-semibold">{t('config.testTitle')}</h2>
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-config-test">{t('config.testEmail')}</Label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            id="mail-config-test"
            size="lg"
            type="email"
            className="w-full min-w-0"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <Button variant="outline" disabled={!email.includes('@')} onClick={sendTest}>
            {t('config.testSend')}
          </Button>
        </div>
        {sent && <p className="text-muted-foreground text-sm">{sent}</p>}
      </div>
    </section>
  );
};
