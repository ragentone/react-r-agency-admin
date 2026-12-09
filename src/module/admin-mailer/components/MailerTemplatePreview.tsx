import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';
import type { IJsxError } from '../types';
import { MailerJsxErrors } from './MailerJsxErrors';

/** Languages of the preview; the names are shown in their own language. */
const LOCALES = [
  { value: 'de', label: 'Deutsch' },
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Русский' },
];

/** Preview of the JSX body with sample values and a language, rendered as soon as the tab opens. Nothing is saved or sent. */
export const MailerTemplatePreview: React.FC<{ mailKey: string; jsx: string }> = ({ mailKey, jsx }) => {
  const { t } = useTranslation('admin-mailer');
  const [locale, setLocale] = useState('de');
  const [html, setHtml] = useState<string | null>(null);
  const [errors, setErrors] = useState<IJsxError[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  // The tab mounts when it becomes visible, so this renders the current JSX every time it is opened.
  useEffect(() => {
    let cancelled = false;
    void MailTemplateApi.previewJsx(mailKey, jsx, locale).then(result => {
      if (cancelled) return;
      if (!result.success || !result.preview) {
        setErrors(result.errors ?? []);
        return setStatus(result.errors?.length ? null : t('templates.error'));
      }
      setErrors([]);
      setStatus(null);
      setHtml(result.preview.html);
    });
    return () => {
      cancelled = true;
    };
  }, [mailKey, jsx, locale, t]);

  return (
    <div className="flex h-[calc(100dvh-14rem)] min-h-96 flex-col gap-2">
      <div className="flex items-center gap-2">
        <Select value={locale} onValueChange={setLocale}>
          <SelectTrigger className="w-40 border-border/50" aria-label={t('preview.language')}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LOCALES.map(item => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <MailerJsxErrors errors={errors} />
      <div className="relative min-h-0 flex-1">
        {html !== null ? (
          <iframe
            title={t('preview.title')}
            sandbox=""
            srcDoc={html}
            className="h-full w-full rounded-xl border border-border/50 bg-white"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl border border-border/50 text-muted-foreground">
            {status ?? t('preview.empty')}
          </div>
        )}
      </div>
      {status && html !== null && <p className="text-muted-foreground">{status}</p>}
    </div>
  );
};
