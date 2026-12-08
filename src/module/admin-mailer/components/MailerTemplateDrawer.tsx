import { AppDrawer } from '@ui/patterns/drawer';
import React, { type CSSProperties, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IMailTemplateDetail, MailTemplateApi } from '../api';
import type { IMailTemplateDraft } from '../types';
import { MailerTemplateForm } from './MailerTemplateForm';
import { MailerTemplatePreview } from './MailerTemplatePreview';

/** Wide enough for the block editor and the preview side by side on desktop (mobile stays full width). */
const DRAWER = {
  style: { '--drawer-content-width': 'min(96dvw, 72rem)' } as CSSProperties,
};

export interface IMailerTarget {
  key: string;
  locale: string;
}

/** Editor drawer of one system mail in one language (opened by a row of the templates table). */
export const MailerTemplateDrawer: React.FC<{
  target: IMailerTarget | null;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ target, onOpenChange, onChanged }) => {
  const { t } = useTranslation('admin-mailer');
  const [detail, setDetail] = useState<IMailTemplateDetail | null>(null);
  const [draft, setDraft] = useState<IMailTemplateDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const key = target?.key ?? null;
  const locale = target?.locale ?? null;

  /** Shows a loaded text (stored or default), or the error. */
  const apply = (result: Awaited<ReturnType<typeof MailTemplateApi.get>>) => {
    if (!result.success || !result.mail) return setError(t('templates.error'));
    setError(null);
    setDetail(result.mail);
    setDraft({
      subject: result.mail.subject,
      preheader: result.mail.preheader,
      blocks: result.mail.blocks,
    });
  };

  useEffect(() => {
    if (!key || !locale) return;
    let cancelled = false;
    void MailTemplateApi.get(key, locale).then(result => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
    // `apply` only uses the setters; the target is the trigger.
  }, [key, locale]);

  const run = async (
    action: () => Promise<{ success: boolean; error?: string | null; field?: string | null }>
  ) => {
    setBusy(true);
    const result = await action();
    setBusy(false);
    if (!result.success) {
      return setError(
        result.error === 'missing_placeholder'
          ? t('form.missing', { field: result.field ?? '' })
          : t('templates.error')
      );
    }
    setError(null);
    onChanged();
    if (key && locale) apply(await MailTemplateApi.get(key, locale));
  };

  return (
    <AppDrawer
      open={target !== null}
      onOpenChange={onOpenChange}
      title={target?.key ?? ''}
      description={target?.locale.toUpperCase() ?? ''}
      direction="right"
      contentProps={DRAWER}
      hideFooter
    >
      {error && <p className="mb-4 text-destructive">{error}</p>}
      {!detail || !draft ? null : (
        <div className="flex flex-col gap-4">
          <p className="text-muted-foreground">
            {detail.customized ? t('templates.state.custom') : t('templates.state.default')}
          </p>
          {detail.required.length > 0 && (
            <p className="text-muted-foreground">
              {t('form.required', { list: detail.required.map(name => `{${name}}`).join(', ') })}
            </p>
          )}
          <MailerTemplateForm
            draft={draft}
            busy={busy}
            onChange={setDraft}
            onSave={() => key && locale && void run(() => MailTemplateApi.save(key, locale, draft))}
            onReset={() => key && locale && void run(() => MailTemplateApi.reset(key, locale))}
          />
          {key && <MailerTemplatePreview mailKey={key} draft={draft} />}
        </div>
      )}
    </AppDrawer>
  );
};
