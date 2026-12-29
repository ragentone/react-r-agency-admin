import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Inbox, Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ITicket, TicketStatus } from '../../types';
import { EmptyState } from '../EmptyState';
import { TicketCard } from './TicketCard';
import { StatusIcon } from './TicketIcons';

interface ITicketColumnProps {
  status: TicketStatus;
  tickets: ITicket[];
  onOpen: (id: string) => void;
  onMove: (ticket: ITicket, status: TicketStatus) => void;
  onDropId: (id: string, status: TicketStatus) => void;
  /** Opens the create form with this column as status. */
  onCreate: (status: TicketStatus) => void;
}

/** One board column: drop target, cards and „+ New“. */
export const TicketColumn: React.FC<ITicketColumnProps> = ({
  status,
  tickets,
  onOpen,
  onMove,
  onDropId,
  onCreate,
}) => {
  const { t } = useTranslation('admin-planning');
  const [over, setOver] = useState(false);
  return (
    <section
      aria-label={t(`status.${status}`)}
      onDragOver={event => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOver(false);
      }}
      onDrop={event => {
        event.preventDefault();
        setOver(false);
        onDropId(event.dataTransfer.getData('text/plain'), status);
      }}
      className={cn(
        'flex min-h-40 min-w-0 flex-col md:min-h-0 gap-1.5 rounded-lg border border-transparent bg-muted/60 p-1.5',
        over && 'border-foreground'
      )}
    >
      <h3 className="hidden items-center gap-1.5 px-1.5 py-1 text-xs font-semibold text-muted-foreground md:flex">
        <StatusIcon status={status} />
        {t(`status.${status}`)} <span className="font-normal">{tickets.length}</span>
      </h3>
      {/* Only this part scrolls, the column head stays. */}
      <div className="flex flex-col gap-1.5 md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain">
        {!tickets.length && <EmptyState compact icon={Inbox} title={t('ticket.empty')} />}
        {tickets.map(ticket => (
          <TicketCard key={ticket.id} ticket={ticket} onOpen={onOpen} onMove={onMove} />
        ))}
        <Button
          type="button"
          variant="ghost"
          className="shrink-0 justify-start"
          onClick={() => onCreate(status)}
        >
          <Plus aria-hidden />
          {t('ticket.quick')}
        </Button>
      </div>
    </section>
  );
};
