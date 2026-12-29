import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { htmlToPlainText } from '@ui/lib/html-to-text';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import { Lock, MessageSquarePlus, Reply, Save, Send, X } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RICH_FEATURES, RICH_HEADINGS, RICH_MAX } from '../../const';

/** „Kommentar hinzufügen“: a line that opens into the editor. */
export const TicketComment: React.FC<{
  canReply: boolean;
  busy: boolean;
  onSend: (text: string, internal: boolean) => Promise<boolean>;
}> = ({ canReply, busy, onSend }) => {
  const { t } = useTranslation('admin-planning');
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [mode, setMode] = useState(canReply ? 'reply' : 'note');

  const send = async () => {
    if (!(await onSend(text, mode === 'note'))) return;
    setText('');
    setOpen(false);
  };

  if (!open) {
    return (
      <Button
        type="button"
        variant="outline"
        size="xl"
        className="justify-start border-border/50 font-normal text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        <MessageSquarePlus aria-hidden />
        {t('activity.add')}
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {canReply && (
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={next => next && setMode(next)}
          className="w-fit rounded-xl border border-border/50 p-0.5"
        >
          <ToggleGroupItem value="reply" className="gap-1.5">
            <Reply aria-hidden className="size-4" />
            {t('activity.reply')}
          </ToggleGroupItem>
          <ToggleGroupItem value="note" className="gap-1.5">
            <Lock aria-hidden className="size-4" />
            {t('activity.note')}
          </ToggleGroupItem>
        </ToggleGroup>
      )}
      <LazyHtmlEditor
        autoFocus
        value={text}
        onChange={setText}
        placeholder={t(`activity.${mode}Hint`)}
        features={RICH_FEATURES}
        headingLevels={RICH_HEADINGS}
        maxLength={RICH_MAX}
        className="rounded-xl"
      />
      <div className="flex gap-2">
        <Button type="button" disabled={busy || !htmlToPlainText(text)} onClick={() => void send()}>
          {mode === 'note' ? <Save aria-hidden /> : <Send aria-hidden />}
          {t(mode === 'note' ? 'activity.saveNote' : 'activity.send')}
        </Button>
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
          <X aria-hidden />
          {t('cancel')}
        </Button>
      </div>
    </div>
  );
};
