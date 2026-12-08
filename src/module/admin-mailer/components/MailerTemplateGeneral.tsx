import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailTemplateDraft } from '../types';

/** Subject and preheader of the mail. */
export const MailerTemplateGeneral: React.FC<{
  draft: IMailTemplateDraft;
  required: string[];
  onChange: (draft: IMailTemplateDraft) => void;
}> = ({ draft, required, onChange }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <div className="flex flex-col gap-5">
      {required.length > 0 && (
        <p className="text-muted-foreground">
          {t('form.required', { list: required.map(name => `{${name}}`).join(', ') })}
        </p>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-subject">{t('form.subject')}</Label>
        <Input
          id="mail-subject"
          size="lg"
          className="w-full min-w-0"
          value={draft.subject}
          onChange={e => onChange({ ...draft, subject: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-preheader">{t('form.preheader')}</Label>
        <Input
          id="mail-preheader"
          size="lg"
          className="w-full min-w-0"
          value={draft.preheader}
          onChange={e => onChange({ ...draft, preheader: e.target.value })}
        />
      </div>
    </div>
  );
};
