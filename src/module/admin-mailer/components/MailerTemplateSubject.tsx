import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';

/** Subject of the mail: plain text, or a translation key of its module (for example `sale.subject`). */
export const MailerTemplateSubject: React.FC<{
  mailKey: string;
  subject: string | null;
  onSaved: () => void;
}> = ({ mailKey, subject, onSaved }) => {
  const { t } = useTranslation('admin-mailer');
  const [value, setValue] = useState(subject ?? '');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    const result = await MailTemplateApi.subject(mailKey, value);
    setBusy(false);
    if (result.success) onSaved();
  };

  return (
    <div className="mb-6 flex flex-col gap-2">
      <Label htmlFor="mail-subject">{t('subject.label')}</Label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          id="mail-subject"
          size="lg"
          className="w-full min-w-0"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <Button variant="outline" disabled={busy} onClick={save}>
          {t('subject.save')}
        </Button>
      </div>
      <span className="text-sm text-muted-foreground">{t('subject.hint')}</span>
    </div>
  );
};
