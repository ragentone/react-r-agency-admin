import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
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

  if (!detail) return error ? <p className="text-destructive">{error}</p> : <Skeleton className="h-40 w-full" />;

  return (
    <div className="flex flex-col gap-4">
      {error && <p className="whitespace-pre-wrap text-destructive">{error}</p>}
      <Tabs value={tab} onValueChange={value => setTab(value as EditorTab)}>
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
            onSaved={() => void editor.reload()}
          />
          <MailerTemplateInfo detail={detail} />
        </TabsContent>
        <TabsContent value="code" className="mt-4 flex flex-col gap-3">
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
        <TabsContent value="preview" className="mt-4">
          <MailerTemplatePreview mailKey={detail.key} jsx={jsx} />
        </TabsContent>
        <TabsContent value="test" className="mt-4">
          <MailerTemplateTest mailKey={detail.key} jsx={jsx} />
        </TabsContent>
      </Tabs>
      <div className="sticky bottom-0 z-10 -mx-4 flex w-full flex-wrap gap-2 border-t border-border/50 bg-background px-4 py-3">
        <Button onClick={() => void editor.save()} disabled={busy}>
          {t('form.save')}
        </Button>
        <Button variant="outline" className="border-border/50" onClick={() => void editor.reset()} disabled={busy}>
          {t('form.reset')}
        </Button>
      </div>
    </div>
  );
};
