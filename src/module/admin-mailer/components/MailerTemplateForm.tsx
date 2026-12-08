import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailTemplateDraft } from '../types';
import { MailerBlockEditor } from './MailerBlockEditor';

/** Subject, preheader, the block builder for the body, save and reset. */
export const MailerTemplateForm: React.FC<{
  draft: IMailTemplateDraft;
  busy: boolean;
  onChange: (draft: IMailTemplateDraft) => void;
  onSave: () => void;
  onReset: () => void;
}> = ({ draft, busy, onChange, onSave, onReset }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-subject">{t('form.subject')}</Label>
        <Input
          size="lg"
          className="w-full min-w-0"
          id="mail-subject"
          value={draft.subject}
          onChange={e => onChange({ ...draft, subject: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-preheader">{t('form.preheader')}</Label>
        <Input
          size="lg"
          className="w-full min-w-0"
          id="mail-preheader"
          value={draft.preheader}
          onChange={e => onChange({ ...draft, preheader: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-bold">{t('form.body')}</span>
        <MailerBlockEditor
          blocks={draft.blocks}
          onChange={blocks => onChange({ ...draft, blocks })}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={onSave} disabled={busy}>
          {t('form.save')}
        </Button>
        <Button variant="outline" onClick={onReset} disabled={busy}>
          {t('form.reset')}
        </Button>
      </div>
    </div>
  );
};
