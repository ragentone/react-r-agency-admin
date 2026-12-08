import { AppDrawer } from '@ui/patterns/drawer';
import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { type CSSProperties, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { MailTemplateApi } from '../api';
import type { IJsxError, IJsxResult, IMailTemplateDetail } from '../types';
import { MailerJsxErrors } from './MailerJsxErrors';
import { MailerTemplateCode } from './MailerTemplateCode';
import { MailerTemplatePlaceholders } from './MailerTemplatePlaceholders';
import { MailerTemplatePreview } from './MailerTemplatePreview';
import { MailerTemplateSubject } from './MailerTemplateSubject';
import { MailerTemplateTest } from './MailerTemplateTest';

type DrawerTab = 'general' | 'code' | 'preview' | 'test';

/** Narrower column on desktop (48 rem max); on a phone it fills almost the whole width. */
const DRAWER = {
  style: { '--drawer-content-width': 'min(92dvw, 48rem)' } as CSSProperties,
};

/** Editor drawer of one system mail: General, Code (JSX in CodeMirror), Preview and Test; save and reset in the footer. */
export const MailerTemplateDrawer: React.FC<{
  mailKey: string | null;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ mailKey, onOpenChange, onChanged }) => {
  const { t } = useTranslation('admin-mailer');
  const [tab, setTab] = useState<DrawerTab>('general');
  const [detail, setDetail] = useState<IMailTemplateDetail | null>(null);
  const [jsx, setJsx] = useState('');
  const [errors, setErrors] = useState<IJsxError[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /** Shows a loaded mail (current version), or the error. */
  const apply = (result: Awaited<ReturnType<typeof MailTemplateApi.get>>) => {
    if (!result.success || !result.mail) return setError(t('templates.error'));
    setError(null);
    setErrors([]);
    setDetail(result.mail);
    setJsx(result.mail.jsx ?? '');
  };

  useEffect(() => {
    if (!mailKey) return;
    let cancelled = false;
    void MailTemplateApi.get(mailKey).then(result => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
    // `apply` only uses the setters; the key is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mailKey]);

  /** Live check while typing: the problems of the JSX, half a second after the last change. Nothing is saved. */
  useEffect(() => {
    if (!mailKey || !jsx.trim()) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void MailTemplateApi.checkJsx(mailKey, jsx).then(result => {
        if (!cancelled) setErrors(result.errors ?? []);
      });
    }, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mailKey, jsx]);

  /** Runs save or reset; problems of the JSX stay in the editor, success shows `message` and reloads the mail. */
  const run = async (action: () => Promise<IJsxResult>, message: string) => {
    if (!mailKey) return;
    setNotice(null);
    setBusy(true);
    const result = await action();
    setBusy(false);
    if (result.errors?.length) {
      setErrors(result.errors);
      return setError(t('code.invalid'));
    }
    if (!result.success) return setError(t('templates.error'));
    setError(null);
    setErrors([]);
    setNotice(message);
    onChanged();
    apply(await MailTemplateApi.get(mailKey));
  };

  const footer = detail ? (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() => void run(() => MailTemplateApi.saveJsx(detail.key, jsx), t('code.saved'))}
        disabled={busy}
      >
        {t('form.save')}
      </Button>
      <Button
        variant="outline"
        onClick={() => void run(() => MailTemplateApi.reset(detail.key), t('code.resetDone'))}
        disabled={busy}
      >
        {t('form.reset')}
      </Button>
    </div>
  ) : null;

  return (
    <AppDrawer
      open={mailKey !== null}
      onOpenChange={onOpenChange}
      title={mailKey ?? ''}
      description={detail?.group ?? ''}
      direction="right"
      contentProps={DRAWER}
      footer={footer}
    >
      {error && <p className="mb-4 whitespace-pre-wrap text-destructive">{error}</p>}
      {!detail ? null : (
        <Tabs value={tab} onValueChange={value => setTab(value as DrawerTab)}>
          <AdminTabsBar
            label={t('drawer.label')}
            fill
            tabs={[
              { value: 'general', label: t('drawer.general') },
              { value: 'code', label: t('drawer.code') },
              { value: 'preview', label: t('drawer.preview') },
              { value: 'test', label: t('drawer.test') },
            ]}
          />
          <TabsContent value="general" className="mt-4">
            <MailerTemplateSubject
              key={detail.subject ?? ''}
              mailKey={detail.key}
              subject={detail.subject}
              onSaved={() => void MailTemplateApi.get(detail.key).then(apply)}
            />
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
              <dt className="text-muted-foreground">{t('info.key')}</dt>
              <dd className="font-bold">{detail.key}</dd>
              <dt className="text-muted-foreground">{t('info.group')}</dt>
              <dd>{detail.group}</dd>
              <dt className="text-muted-foreground">{t('info.from')}</dt>
              <dd>{t(`templates.from.${detail.from}`)}</dd>
              <dt className="text-muted-foreground">{t('info.path')}</dt>
              <dd className="break-all font-mono text-sm">{detail.path}</dd>
              <dt className="text-muted-foreground">{t('templates.columns.state')}</dt>
              <dd>{detail.customized ? t('templates.state.custom') : t('templates.state.default')}</dd>
            </dl>
            <p className="mt-6 text-muted-foreground">{t('info.hint')}</p>
            <MailerTemplatePlaceholders items={detail.placeholders} />
          </TabsContent>
          <TabsContent value="code" className="mt-4 flex flex-col gap-3">
            <MailerTemplateCode
              value={jsx}
              placeholders={detail.placeholders}
              onChange={value => {
                setNotice(null);
                setJsx(value);
              }}
            />
            <MailerJsxErrors errors={jsx.trim() ? errors : []} />
            {notice && (
              <Alert className="border-border/50">
                <AlertDescription>{notice}</AlertDescription>
              </Alert>
            )}
          </TabsContent>
          <TabsContent value="preview" className="mt-4">
            <MailerTemplatePreview mailKey={detail.key} jsx={jsx} />
          </TabsContent>
          <TabsContent value="test" className="mt-4">
            <MailerTemplateTest mailKey={detail.key} jsx={jsx} />
          </TabsContent>
        </Tabs>
      )}
    </AppDrawer>
  );
};
