import { useBlocker } from '@tanstack/react-router';
import { AdminTabsBar } from '@ui/admin-kit';
import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';

import { useDocumentTemplateEditor } from '../hooks/use-document-template-editor';
import { DocumentJsxErrors } from './DocumentJsxErrors';
import { DocumentResetDialog } from './DocumentResetDialog';
import { DocumentTemplateCode } from './DocumentTemplateCode';
import { DocumentTemplateInfo } from './DocumentTemplateInfo';
import { DocumentTemplatePreview } from './DocumentTemplatePreview';

type EditorTab = 'general' | 'code' | 'preview';

/** Editor of one document type: General, Code (JSX in CodeMirror) and Preview; save and reset below the tabs. */
export const DocumentTemplateEditor: React.FC<{ templateKey: string }> = ({ templateKey }) => {
  const [tab, setTab] = useState<EditorTab>('general');
  const [confirmReset, setConfirmReset] = useState(false);
  const editor = useDocumentTemplateEditor(templateKey);
  const { detail, jsx, errors, busy, error, notice, dirty } = editor;

  // Leaving the page or closing the tab with unsaved changes asks first.
  useBlocker({
    shouldBlockFn: () => dirty && !window.confirm('Ungespeicherte Änderungen verwerfen?'),
    enableBeforeUnload: () => dirty,
  });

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
            label="Vorlage"
            fill
            tabs={[
              { value: 'general', label: 'Allgemein' },
              { value: 'code', label: 'Code' },
              { value: 'preview', label: 'Vorschau' },
            ]}
          />
        </div>
        <TabsContent value="general" className="mt-3 min-h-0 flex-1 overflow-y-auto">
          <DocumentTemplateInfo detail={detail} />
        </TabsContent>
        <TabsContent value="code" className="mt-3 flex min-h-0 flex-1 flex-col gap-3">
          <DocumentTemplateCode
            value={jsx}
            placeholders={detail.placeholders}
            required={detail.required}
            settings={detail.settings}
            onChange={editor.changeJsx}
          />
          <DocumentJsxErrors errors={jsx.trim() ? errors : []} />
          {notice && (
            <Alert className="border-border/50">
              <AlertDescription>{notice}</AlertDescription>
            </Alert>
          )}
        </TabsContent>
        <TabsContent value="preview" className="mt-3 flex min-h-0 flex-1 flex-col">
          <DocumentTemplatePreview
            templateKey={detail.key}
            jsx={jsx}
            settings={detail.settings ?? []}
            values={editor.settings}
            onSettingChange={editor.changeSetting}
            locales={detail.locales ?? ['de']}
          />
        </TabsContent>
      </Tabs>
      <div className="-mx-3 mt-auto flex shrink-0 flex-wrap gap-2 border-t border-border/50 bg-background px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-4 sm:px-4 md:-mx-6 md:px-6">
        <Button onClick={() => void editor.save()} disabled={busy}>
          Speichern
        </Button>
        <Button
          variant="outline"
          className="border-border/50"
          onClick={() => setConfirmReset(true)}
          disabled={busy}
        >
          Zurücksetzen
        </Button>
      </div>
      <DocumentResetDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        onConfirm={() => void editor.reset()}
      />
    </div>
  );
};
