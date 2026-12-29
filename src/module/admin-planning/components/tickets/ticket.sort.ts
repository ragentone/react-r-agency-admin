import { type ITicket, TICKET_PRIORITIES, TICKET_STATUS } from '../../types';

export interface TicketSort {
  by: 'kind' | 'key' | 'title' | 'status' | 'assignee' | 'priority' | 'changed';
  down: boolean;
}

const VALUE: Record<TicketSort['by'], (ticket: ITicket) => string | number> = {
  kind: ticket => ticket.kind,
  key: ticket => ticket.number,
  title: ticket => ticket.title.toLowerCase(),
  status: ticket => TICKET_STATUS.indexOf(ticket.status),
  assignee: ticket => ticket.assignee?.alias.toLowerCase() ?? '',
  priority: ticket => TICKET_PRIORITIES.indexOf(ticket.priority),
  changed: ticket => ticket.changedAt,
};

export const sortTickets = (tickets: ITicket[], { by, down }: TicketSort): ITicket[] =>
  [...tickets].sort((a, b) => {
    const x = VALUE[by](a);
    const y = VALUE[by](b);
    const result = x < y ? -1 : x > y ? 1 : 0;
    return down ? -result : result;
  });
