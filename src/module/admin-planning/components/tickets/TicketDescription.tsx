import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { htmlToPlainText } from '@ui/lib/html-to-text';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Check, Pencil, X } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RICH_FEATURES, RICH_HEADINGS, RICH_MAX } from '../../const';
import type { Values } from '../../types';
import { RichText } from './RichText';

/** Reads like text; a click opens the editor with „Speichern“ and „Abbrechen“. */
export const TicketDescription: React.FC<{
  value: string;
  busy: boolean;
  onSave: (values: Values) => Promise<boolean>;
}> = ({ value, busy, onSave }) => {
  const { t } = useTranslation('admin-planning');
  const [draft, setDraft] = useState<string | null>(null);

  const save = async () => {
    if (await onSave({ description: draft ?? '' })) setDraft(null);
  };

  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        {t('field.description')}
        <Pencil aria-hidden className="size-3.5 text-muted-foreground" />
      </h3>
      {draft === null ? (
        <div
          role="button"
          tabIndex={0}
          aria-label={t('ticket.editDescription')}
          className="cursor-text rounded-lg px-2 py-1 text-sm hover:bg-muted/50"
          onClick={event => !(event.target as HTMLElement).closest('a') && setDraft(value)}
          onKeyDown={event => event.key === 'Enter' && setDraft(value)}
        >
          {htmlToPlainText(value) ? (
            <RichText html={value} />
          ) : (
            <p className="text-muted-foreground">{t('ticket.addDescription')}</p>
          )}
        </div>
      ) : (
        <>
          <LazyHtmlEditor
            autoFocus
            value={draft}
            onChange={setDraft}
            features={RICH_FEATURES}
            headingLevels={RICH_HEADINGS}
            maxLength={RICH_MAX}
            className="rounded-xl"
          />
          <div className="flex gap-2">
            <Button type="button" disabled={busy} onClick={() => void save()}>
              <Check aria-hidden />
              {t('save')}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setDraft(null)}>
              <X aria-hidden />
              {t('cancel')}
            </Button>
          </div>
        </>
      )}
    </section>
  );
};
