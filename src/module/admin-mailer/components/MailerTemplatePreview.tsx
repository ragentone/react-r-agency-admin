import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import { RefreshCw } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';

/** Languages of the preview; the names are shown in their own language. */
const LOCALES = [
  { value: 'de', label: 'Deutsch' },
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Русский' },
];

/** Preview of the source in the editor with sample values and a language, full height. Nothing is saved or sent. */
export const MailerTemplatePreview: React.FC<{ mailKey: string; source: string }> = ({
  mailKey,
  source,
}) => {
  const { t } = useTranslation('admin-mailer');
  const [locale, setLocale] = useState('de');
  const [html, setHtml] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const load = async (next: string) => {
    const result = await MailTemplateApi.preview(mailKey, source, next);
    if (!result.success || !result.preview) {
      return setStatus(t('code.error', { message: result.field ?? '' }));
    }
    setStatus(null);
    setHtml(result.preview.html);
  };

  const change = (next: string) => {
    setLocale(next);
    if (html !== null) void load(next);
  };

  return (
    <div className="flex h-[calc(100dvh-14rem)] min-h-96 flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <Select value={locale} onValueChange={change}>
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
        <Button
          variant="outline"
          size="icon"
          className="border-border/50"
          onClick={() => void load(locale)}
          aria-label={t('preview.show')}
          title={t('preview.show')}
        >
          <RefreshCw />
        </Button>
      </div>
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
