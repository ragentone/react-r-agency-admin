import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';
import type { IMailTemplateDraft } from '../types';

/** Preview of the unsaved draft with sample values, and a test mail to one address. */
export const MailerTemplatePreview: React.FC<{ mailKey: string; draft: IMailTemplateDraft }> = ({
  mailKey,
  draft,
}) => {
  const { t } = useTranslation('admin-mailer');
  const [html, setHtml] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const preview = async () => {
    const result = await MailTemplateApi.preview(mailKey, draft);
    if (!result.success || !result.preview) return setStatus(t('preview.failed'));
    setStatus(null);
    setHtml(result.preview.html);
  };

  const test = async () => {
    const result = await MailTemplateApi.test(mailKey, draft, email);
    setStatus(result.success ? t('preview.sent') : t('preview.failed'));
  };

  return (
    <div className="flex flex-col gap-4 border-t border-border/50 pt-5">
      <span className="font-bold">{t('preview.title')}</span>
      <Button variant="outline" className="self-start" onClick={preview}>
        {t('preview.show')}
      </Button>
      {html !== null && (
        <iframe
          title={t('preview.title')}
          sandbox=""
          srcDoc={html}
          className="h-96 w-full rounded-xl border border-border/50 bg-white"
        />
      )}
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
      </div>
      {status && <p className="text-muted-foreground">{status}</p>}
    </div>
  );
};
