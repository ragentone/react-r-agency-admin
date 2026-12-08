import { AppFormDrawer } from '@ui/patterns/drawer';
import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  FileUpload,
  FileUploadDescription,
  FileUploadDropzone,
  FileUploadList,
  FileUploadTitle,
  FileUploadTrigger,
} from '@ui/shad-cn/components/file-upload.tsx';
import { Info } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { TextBlockAdminApi } from '../api';
import type { ITextBlockImportItem, ITextBlockImportReport } from '../types';

const EXAMPLE = `{
  "de": { "shop": { "color": { "yellow": "Gelb" } } },
  "en": { "shop": { "color": { "yellow": "Yellow" } } },
  "meta": { "type": "text", "visibility": "public" }
}`;

/** Import of a nested JSON file: a preview first, then only the new and changed texts are written. */
export const TextBlockImportDrawer: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImported: () => void;
}> = ({ open, onOpenChange, onImported }) => {
  const { t } = useTranslation('text-blocks');
  const [json, setJson] = useState('');
  const [report, setReport] = useState<ITextBlockImportReport | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const count = (status: ITextBlockImportItem['status']) =>
    report?.items.filter(item => item.status === status).length ?? 0;
  const writable = count('new') + count('changed');
  const errors = report?.items.filter(item => item.status === 'error') ?? [];

  const codeText = (code?: string) => {
    const suffix = code?.replace(/^text_block_/, '') ?? 'unknown';
    return t(`error.${suffix}`, { defaultValue: t('error.unknown') });
  };

  const preview = async (text: string) => {
    setBusy(true);
    const result = await TextBlockAdminApi.importJson(text, false);
    setBusy(false);
    if (!result.ok) {
      setReport(null);
      setFileError(codeText(result.error));
      return;
    }
    setFileError(null);
    setReport(result.data);
  };

  const pick = async (file: File | undefined) => {
    setReport(null);
    setFileError(null);
    if (!file) {
      setJson('');
      return;
    }
    const text = await file.text();
    setJson(text);
    await preview(text);
  };

  const submit = async () => {
    setBusy(true);
    const result = await TextBlockAdminApi.importJson(json, true);
    setBusy(false);
    if (!result.ok) {
      toast.error(codeText(result.error));
      return;
    }
    const failed = result.data.items.filter(item => item.status === 'error').length;
    toast.success(t('import.done', { count: result.data.items.length - failed }));
    onImported();
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('import.title')}
      size="auto"
      busy={busy}
      submitLabel={t('import.submit')}
      submitDisabled={!report || writable === 0}
      onSubmit={() => void submit()}
    >
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <Alert className="border-border/50">
          <Info aria-hidden="true" />
          <AlertDescription>
            <p>{t('import.hint')}</p>
            <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-2 text-caption">{EXAMPLE}</pre>
          </AlertDescription>
        </Alert>
        <FileUpload
          accept={{ 'application/json': ['.json'] }}
          maxFiles={1}
          disabled={busy}
          onFileChange={({ acceptedFiles }) => void pick(acceptedFiles[0])}
          className="w-full"
        >
          <FileUploadDropzone className="border-border/50">
            <FileUploadTitle>{t('import.file')}</FileUploadTitle>
            <FileUploadDescription>{t('import.fileHint')}</FileUploadDescription>
            <FileUploadTrigger asChild>
              <Button type="button" variant="outline" size="lg" disabled={busy}>
                {t('import.file')}
              </Button>
            </FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadList className="border-border/50" />
        </FileUpload>
        {fileError && (
          <p role="alert" className="text-caption text-destructive">
            {fileError}
          </p>
        )}
        {report && (
          <div className="flex flex-col gap-2 text-body">
            <p>{t('import.counts', { created: count('new'), changed: count('changed'), same: count('unchanged'), failed: errors.length })}</p>
            {errors.length > 0 && (
              <ul className="flex flex-col gap-1 text-caption text-destructive">
                {errors.slice(0, 20).map(item => (
                  <li key={`${item.locale}:${item.key}`}>
                    {item.locale} · {item.key || '–'}: {codeText(item.error)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </AppFormDrawer>
  );
};
