import { Button } from '@ui/shad-cn/components/button.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { ListPlus, Paperclip } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useScreenshotCrop } from '../../hooks/use-screenshot-crop';
import type { ITicket, Values } from '../../types';
import { ScreenshotPreview } from './ScreenshotPreview';
import { TicketDescription } from './TicketDescription';

interface ITicketTextProps {
  ticket: ITicket;
  image: string | null;
  busy: boolean;
  onSave: (values: Values) => Promise<boolean>;
  onToPlan: () => void;
}

/** Large title (edit in place), actions, description and attachment. */
export const TicketText: React.FC<ITicketTextProps> = ({
  ticket,
  image,
  busy,
  onSave,
  onToPlan,
}) => {
  const { t } = useTranslation('admin-planning');
  const [title, setTitle] = useState(ticket.title);
  const file = useRef<HTMLInputElement>(null);

  const saveTitle = () => {
    if (!title.trim()) setTitle(ticket.title);
    else if (title !== ticket.title) void onSave({ title });
  };
  // `null` = unchanged, `''` = remove. Sent to the server only with „Speichern“.
  const [draft, setDraft] = useState<string | null>(null);
  const crop = useScreenshotCrop(setDraft);
  const shown = draft ?? image;
  const saveImage = async () => {
    if (draft !== null && (await onSave({ image: draft }))) setDraft(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <Textarea
        rows={1}
        value={title}
        maxLength={200}
        aria-label={t('field.title')}
        className="min-h-0 resize-none border-transparent px-2 py-1 text-xl font-semibold shadow-none hover:bg-muted/50"
        onChange={event => setTitle(event.target.value.replace(/\n/g, ' '))}
        onBlur={saveTitle}
        onKeyDown={event => {
          if (event.key !== 'Enter') return;
          event.preventDefault();
          event.currentTarget.blur();
        }}
      />
      <div className="flex flex-wrap gap-2">
        <input
          ref={file}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={event => {
            void crop.pick(event.target.files?.[0]);
            event.target.value = '';
          }}
        />
        <Button
          type="button"
          variant="secondary"
          disabled={busy}
          onClick={() => file.current?.click()}
        >
          <Paperclip aria-hidden />
          {t('ticket.attach')}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={busy || Boolean(ticket.planItemId)}
          onClick={onToPlan}
        >
          <ListPlus aria-hidden />
          {t(ticket.planItemId ? 'ticket.inPlan' : 'ticket.toPlan')}
        </Button>
      </div>
      <TicketDescription value={ticket.description} busy={busy} onSave={onSave} />
      {shown && (
        <ScreenshotPreview
          image={shown}
          disabled={busy}
          onRemove={() => setDraft(image ? '' : null)}
        />
      )}
      {draft !== null && (
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" disabled={busy} onClick={() => void saveImage()}>
            {t('save')}
          </Button>
          <Button type="button" variant="ghost" disabled={busy} onClick={() => setDraft(null)}>
            {t('ticket.discard')}
          </Button>
          <span className="text-sm text-muted-foreground">
            {t(draft ? 'ticket.imageUnsaved' : 'ticket.imageRemoved')}
          </span>
        </div>
      )}
      {crop.dialog}
    </div>
  );
};
