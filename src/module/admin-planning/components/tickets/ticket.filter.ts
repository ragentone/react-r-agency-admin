import { htmlToPlainText } from '@ui/lib/html-to-text';

import type { ITicket } from '../../types';

export interface ITicketFilter {
  kind: string;
  priority: string;
  assignee: string;
}

export const NO_FILTER: ITicketFilter = { kind: 'all', priority: 'all', assignee: 'all' };

export const matches = (ticket: ITicket, query: string, filter: ITicketFilter) => {
  const text =
    `t-${ticket.number} ${ticket.title} ${htmlToPlainText(ticket.description)}`.toLowerCase();
  return (
    text.includes(query.trim().toLowerCase()) &&
    (filter.kind === 'all' || ticket.kind === filter.kind) &&
    (filter.priority === 'all' || ticket.priority === filter.priority) &&
    (filter.assignee === 'all' || (ticket.assignee?.id ?? 'none') === filter.assignee)
  );
};
