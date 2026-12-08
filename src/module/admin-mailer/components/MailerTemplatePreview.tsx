import { Button } from '@ui/shad-cn/components/button.tsx';
import { RefreshCw } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MailTemplateApi } from '../api';

/** Preview of the source in the editor with sample values, full height. Nothing is saved or sent. */
export const MailerTemplatePreview: React.FC<{ mailKey: string; source: string }> = ({
  mailKey,
  source,
}) => {
  const { t } = useTranslation('admin-mailer');
  const [html, setHtml] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const load = async () => {
    const result = await MailTemplateApi.preview(mailKey, source);
    if (!result.success || !result.preview) {
      return setStatus(t('code.error', { message: result.field ?? '' }));
    }
    setStatus(null);
    setHtml(result.preview.html);
  };

  return (
    <div className="relative flex h-[calc(100dvh-14rem)] min-h-96 flex-col">
      <Button
        variant="outline"
        size="icon"
        className="absolute right-2 top-2 z-10 border-border/50 bg-background"
        onClick={load}
        aria-label={t('preview.show')}
        title={t('preview.show')}
      >
        <RefreshCw />
      </Button>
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
      {status && html !== null && <p className="mt-2 text-muted-foreground">{status}</p>}
    </div>
  );
};
