import { AdminTabsBar } from '@ui/admin-kit';
import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useMailTemplateEditor } from '../hooks/use-mail-template-editor';
import { MailerJsxErrors } from './MailerJsxErrors';
import { MailerTemplateCode } from './MailerTemplateCode';
import { MailerTemplateInfo } from './MailerTemplateInfo';
import { MailerTemplatePreview } from './MailerTemplatePreview';
import { MailerTemplateSubject } from './MailerTemplateSubject';
import { MailerTemplateTest } from './MailerTemplateTest';

type EditorTab = 'general' | 'code' | 'preview' | 'test';

/** Editor of one system mail: General, Code (JSX in CodeMirror), Preview and Test; save and reset below the tabs. */
export const MailerTemplateEditor: React.FC<{ mailKey: string }> = ({ mailKey }) => {
  const { t } = useTranslation('admin-mailer');
  const [tab, setTab] = useState<EditorTab>('general');
  const editor = useMailTemplateEditor(mailKey);
  const { detail, jsx, errors, busy, error, notice } = editor;

  if (!detail)
    return error ? (
      <p className="text-destructive">{error}</p>
    ) : (
      <Skeleton className="h-40 w-full" />
    );

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {error && <p className="whitespace-pre-wrap text-destructive">{error}</p>}
      <Tabs
        value={tab}
        onValueChange={value => setTab(value as EditorTab)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="shrink-0">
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
        </div>
        <TabsContent value="general" className="mt-3 min-h-0 flex-1 overflow-y-auto">
          <MailerTemplateSubject
            key={detail.subject ?? ''}
            mailKey={detail.key}
            subject={detail.subject}
            onSaved={() => void editor.reload()}
          />
          <MailerTemplateInfo detail={detail} />
        </TabsContent>
        <TabsContent value="code" className="mt-3 flex min-h-0 flex-1 flex-col gap-3">
          <MailerTemplateCode
            value={jsx}
            placeholders={detail.placeholders}
            onChange={editor.changeJsx}
          />
          <MailerJsxErrors errors={jsx.trim() ? errors : []} />
          {notice && (
            <Alert className="border-border/50">
              <AlertDescription>{notice}</AlertDescription>
            </Alert>
          )}
        </TabsContent>
        <TabsContent value="preview" className="mt-3 flex min-h-0 flex-1 flex-col">
          <MailerTemplatePreview mailKey={detail.key} jsx={jsx} />
        </TabsContent>
        <TabsContent value="test" className="mt-3 min-h-0 flex-1 overflow-y-auto">
          <MailerTemplateTest mailKey={detail.key} jsx={jsx} />
        </TabsContent>
      </Tabs>
      <div className="-mx-3 mt-auto flex shrink-0 flex-wrap gap-2 border-t border-border/50 bg-background px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-4 sm:px-4 md:-mx-6 md:px-6">
        <Button onClick={() => void editor.save()} disabled={busy}>
          {t('form.save')}
        </Button>
        <Button
          variant="outline"
          className="border-border/50"
          onClick={() => void editor.reset()}
          disabled={busy}
        >
          {t('form.reset')}
        </Button>
      </div>
    </div>
  );
};
