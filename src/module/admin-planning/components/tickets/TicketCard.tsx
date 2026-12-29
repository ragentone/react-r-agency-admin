import { AdminRowMenu } from '@ui/admin-kit';
import { cn } from '@ui/lib/utils';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Paperclip } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type ITicket, TICKET_STATUS, type TicketStatus } from '../../types';
import { Initials } from './Initials';
import { KindIcon, PriorityIcon } from './TicketIcons';

interface ITicketCardProps {
  ticket: ITicket;
  onOpen: (id: string) => void;
  onMove: (ticket: ITicket, status: TicketStatus) => void;
}

/** Card of the board. ⋯ moves it where drag and drop does not work (touch, keyboard). */
export const TicketCard: React.FC<ITicketCardProps> = ({ ticket, onOpen, onMove }) => {
  const { t } = useTranslation('admin-planning');
  const done = ticket.status === 'done';
  return (
    <article
      draggable
      onDragStart={event => event.dataTransfer.setData('text/plain', ticket.id)}
      className="rounded-md border border-border/50 bg-background hover:bg-muted/40"
    >
      <button
        type="button"
        onClick={() => onOpen(ticket.id)}
        className="flex w-full cursor-pointer flex-col items-start gap-1.5 px-3 pt-3 text-left"
      >
        <span
          className={cn('text-sm wrap-break-word', done && 'text-muted-foreground line-through')}
        >
          {ticket.title}
        </span>
        {ticket.area && (
          <Badge variant="outline" className="border-border/50 font-medium">
            {t(`area.${ticket.area}`)}
          </Badge>
        )}
      </button>
      <div className="flex items-center gap-2 pr-1 pb-1 pl-3 text-xs text-muted-foreground">
        <KindIcon kind={ticket.kind} />
        <span className={cn(done && 'line-through')}>T-{ticket.number}</span>
        <PriorityIcon priority={ticket.priority} />
        {ticket.hasImage && (
          <Paperclip role="img" aria-label={t('field.screenshot')} className="size-3.5" />
        )}
        <Initials name={ticket.assignee?.alias} className="ml-auto" />
        <AdminRowMenu
          label={t('ticket.move')}
          items={TICKET_STATUS.filter(status => status !== ticket.status).map(status => ({
            key: status,
            label: t('ticket.moveTo', { status: t(`status.${status}`) }),
            onSelect: () => onMove(ticket, status),
          }))}
        />
      </div>
    </article>
  );
};
