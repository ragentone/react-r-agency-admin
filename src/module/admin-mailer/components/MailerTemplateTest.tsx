import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';
import type { IJsxError } from '../types';
import { MailerJsxErrors } from './MailerJsxErrors';

/** Sends the JSX body with sample values as a test mail to one address. Nothing is saved. */
export const MailerTemplateTest: React.FC<{ mailKey: string; jsx: string }> = ({ mailKey, jsx }) => {
  const { t } = useTranslation('admin-mailer');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<IJsxError[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  const test = async () => {
    const result = await MailTemplateApi.testJsx(mailKey, jsx, email);
    setErrors(result.errors ?? []);
    setStatus(result.success ? t('preview.sent') : result.errors?.length ? null : t('preview.failed'));
  };

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="mail-test-email">{t('preview.email')}</Label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          size="lg"
          className="w-full min-w-0"
          id="mail-test-email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <Button variant="outline" disabled={!email.includes('@')} onClick={test}>
          {t('preview.send')}
        </Button>
      </div>
      <MailerJsxErrors errors={errors} />
      {status && <p className="text-muted-foreground">{status}</p>}
    </div>
  );
};
