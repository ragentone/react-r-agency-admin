import { cn } from '@ui/lib/utils';
import { AlarmClock, CalendarDays, MessageSquare, Paperclip } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITicket } from '../../types';
import { formatDue, isOverdue } from '../../utils/due';

/** Attachment, number of comments and due date of a card; overdue is bold. */
export const CardMeta: React.FC<{ ticket: ITicket }> = ({ ticket }) => {
  const { t, i18n } = useTranslation('admin-planning');
  const overdue = isOverdue(ticket.dueDate, ticket.status);
  const Due = overdue ? AlarmClock : CalendarDays;
  return (
    <>
      {ticket.hasImage && (
        <Paperclip role="img" aria-label={t('field.screenshot')} className="size-3.5 shrink-0" />
      )}
      {ticket.commentCount > 0 && (
        <span className="flex items-center gap-0.5" title={t('activity.comments')}>
          <MessageSquare aria-hidden className="size-3.5" />
          {ticket.commentCount}
        </span>
      )}
      {ticket.dueDate && (
        <span
          title={t(overdue ? 'field.overdue' : 'field.due')}
          className={cn(
            'flex items-center gap-1 whitespace-nowrap',
            overdue && 'font-semibold text-foreground'
          )}
        >
          <Due aria-label={t(overdue ? 'field.overdue' : 'field.due')} className="size-3.5" />
          {formatDue(ticket.dueDate, i18n.language)}
        </span>
      )}
    </>
  );
};
