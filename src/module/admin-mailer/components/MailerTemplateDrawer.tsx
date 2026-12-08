import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { type CSSProperties, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { type IMailTemplateDetail, MailTemplateApi } from '../api';
import type { IMailTemplateDraft } from '../types';
import { MailerTemplateForm } from './MailerTemplateForm';
import { MailerTemplateGeneral } from './MailerTemplateGeneral';
import { MailerTemplatePreview } from './MailerTemplatePreview';

export interface IMailerTarget {
  key: string;
  locale: string;
}

type DrawerTab = 'general' | 'content' | 'preview';

/** Narrower column on desktop (48 rem max); on a phone it fills almost the whole width. */
const DRAWER = {
  style: { '--drawer-content-width': 'min(92dvw, 48rem)' } as CSSProperties,
};

/** Editor drawer of one system mail in one language: tabs General, Content and Preview; save and reset in the footer. */
export const MailerTemplateDrawer: React.FC<{
  target: IMailerTarget | null;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ target, onOpenChange, onChanged }) => {
  const { t } = useTranslation('admin-mailer');
  const [tab, setTab] = useState<DrawerTab>('general');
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const footer =
    draft && key && locale ? (
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => void run(() => MailTemplateApi.save(key, locale, draft))}
          disabled={busy}
        >
          {t('form.save')}
        </Button>
        <Button
          variant="outline"
          onClick={() => void run(() => MailTemplateApi.reset(key, locale))}
          disabled={busy}
        >
          {t('form.reset')}
        </Button>
      </div>
    ) : null;

  return (
    <AppDrawer
      open={target !== null}
      onOpenChange={onOpenChange}
      title={target?.key ?? ''}
      description={target?.locale.toUpperCase() ?? ''}
      direction="right"
      contentProps={DRAWER}
      footer={footer}
    >
      {error && <p className="mb-4 text-destructive">{error}</p>}
      {!detail || !draft ? null : (
        <Tabs value={tab} onValueChange={value => setTab(value as DrawerTab)}>
          <AdminTabsBar
            label={t('drawer.label')}
            fill
            tabs={[
              { value: 'general', label: t('drawer.general') },
              { value: 'content', label: t('drawer.content') },
              { value: 'preview', label: t('drawer.preview') },
            ]}
          />
          <TabsContent value="general" className="mt-4">
            <MailerTemplateGeneral draft={draft} required={detail.required} onChange={setDraft} />
          </TabsContent>
          <TabsContent value="content" className="mt-4">
            <MailerTemplateForm
              draft={draft}
              placeholders={detail.placeholders}
              onChange={setDraft}
            />
          </TabsContent>
          <TabsContent value="preview" className="mt-4">
            {key && <MailerTemplatePreview mailKey={key} draft={draft} />}
          </TabsContent>
        </Tabs>
      )}
    </AppDrawer>
  );
};
