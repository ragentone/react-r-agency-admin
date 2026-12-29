import { Button } from '@ui/shad-cn/components/button.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { ListPlus, Paperclip, X } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { ITicket, Values } from '../../types';
import { toScreenshot } from '../../utils/image';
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
  const attach = async (picked: File | undefined) => {
    if (!picked) return;
    const data = await toScreenshot(picked);
    if (data) await onSave({ image: data });
    else toast.error(t('imageFailed'));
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
            void attach(event.target.files?.[0]);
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
      {image && (
        <div className="relative w-fit max-w-full">
          <img
            src={image}
            alt={t('field.screenshot')}
            className="max-h-72 max-w-full rounded-lg border border-border/50"
          />
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            className="absolute top-2 right-2"
            disabled={busy}
            aria-label={t('ticket.detach')}
            onClick={() => void onSave({ image: '' })}
          >
            <X aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
};
