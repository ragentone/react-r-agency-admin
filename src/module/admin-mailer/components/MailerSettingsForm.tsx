import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useMailSettings } from '../hooks/use-mail-settings';
import { MailSettingsApi } from '../settings.api';
import type { IMailSettings } from '../types';

const EMPTY: IMailSettings = { senderName: '', replyTo: '', companyName: '', addressLines: [], vatId: '' };

/** Absender, Firma und Anschrift. Speichern erst, wenn die Werte geladen sind. */
export const MailerSettingsForm: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const { data } = useMailSettings();
  // The draft is the user's edit; without one the loaded settings are shown.
  const [draft, setDraft] = useState<IMailSettings | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const form = draft ?? data ?? null;
  const view = form ?? EMPTY;

  const set = <K extends keyof IMailSettings>(key: K, value: IMailSettings[K]) => {
    if (form) setDraft({ ...form, [key]: value });
  };

  const save = async () => {
    if (!form) return;
    const result = await MailSettingsApi.save(form);
    if (result.success && result.settings) {
      setDraft(result.settings);
      setStatus(t('config.saved'));
    } else {
      setStatus(t('config.saveFailed'));
    }
  };

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/50 bg-white p-4">
      <h2 className="text-base font-semibold">{t('config.senderTitle')}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="mail-sender-name">{t('config.senderName')}</Label>
          <Input
            id="mail-sender-name"
            size="lg"
            value={view.senderName}
            onChange={e => set('senderName', e.target.value)}
          />
          <p className="text-muted-foreground text-sm">{t('config.senderNameHint')}</p>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="mail-reply-to">{t('config.replyTo')}</Label>
          <Input
            id="mail-reply-to"
            size="lg"
            type="email"
            value={view.replyTo}
            onChange={e => set('replyTo', e.target.value)}
          />
        </div>
      </div>

      <h2 className="text-base font-semibold">{t('config.companyTitle')}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="mail-company">{t('config.companyName')}</Label>
          <Input
            id="mail-company"
            size="lg"
            value={view.companyName}
            onChange={e => set('companyName', e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="mail-vat">{t('config.vatId')}</Label>
          <Input
            id="mail-vat"
            size="lg"
            value={view.vatId}
            onChange={e => set('vatId', e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="mail-address">{t('config.addressLines')}</Label>
        <Textarea
          id="mail-address"
          rows={4}
          value={view.addressLines.join('\n')}
          onChange={e => set('addressLines', e.target.value.split('\n'))}
        />
        <p className="text-muted-foreground text-sm">{t('config.addressHint')}</p>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={save} disabled={!form}>
          {t('config.save')}
        </Button>
        {status && <span className="text-muted-foreground text-sm">{status}</span>}
      </div>
    </section>
  );
};
