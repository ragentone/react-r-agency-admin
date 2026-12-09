import React, { useEffect, useState } from 'react';

import { pdfUrl } from '../document.pdf';
import { type DocumentSettings, DocumentTemplateApi, type IDocumentSetting, type IJsxProblem } from '../template.api';
import { DocumentJsxErrors } from './DocumentJsxErrors';
import { DocumentTemplateSettings } from './DocumentTemplateSettings';

/** PDF preview of the JSX in the editor, rendered when the tab opens and on every switch change. Nothing is saved. */
export const DocumentTemplatePreview: React.FC<{
  templateKey: string;
  jsx: string;
  settings: IDocumentSetting[];
  values: DocumentSettings;
  onSettingChange: (key: string, value: boolean) => void;
  locales: string[];
}> = ({ templateKey, jsx, settings, values, onSettingChange, locales }) => {
  const [locale, setLocale] = useState(locales.includes('de') ? 'de' : (locales[0] ?? 'de'));
  const [src, setSrc] = useState<string | null>(null);
  const [errors, setErrors] = useState<IJsxProblem[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  // The tab mounts when it becomes visible, so this renders the current JSX every time it is opened.
  useEffect(() => {
    let cancelled = false;
    let url: string | null = null;
    void DocumentTemplateApi.preview(templateKey, jsx, values, locale).then(async result => {
      if (cancelled) return;
      if (result.ok && result.data) {
        url = pdfUrl(result.data);
        return setSrc(url);
      }
      const check = await DocumentTemplateApi.check(templateKey, jsx);
      if (cancelled) return;
      setErrors(check.errors ?? []);
      setStatus(
        check.errors?.length
          ? 'Die Vorlage hat Fehler.'
          : result.error === 'no_document'
            ? 'Noch kein festgeschriebenes Dokument für die Vorschau.'
            : result.error ?? 'Vorschau fehlgeschlagen.'
      );
    });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [templateKey, jsx, values, locale]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2">
      <DocumentJsxErrors errors={errors} />
      <div className="relative min-h-0 flex-1">
        <DocumentTemplateSettings
          items={settings}
          values={values}
          onChange={onSettingChange}
          locales={locales}
          locale={locale}
          onLocaleChange={setLocale}
        />
        {src !== null ? (
          <iframe title="PDF-Vorschau" src={src} className="h-full w-full rounded-xl border border-border/50 bg-white" />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl border border-border/50 p-4 text-center text-muted-foreground">
            {status ?? 'Vorschau wird erstellt …'}
          </div>
        )}
      </div>
    </div>
  );
};
