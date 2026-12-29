import { Badge } from '@ui/shad-cn/components/badge.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import { ArrowDown, ArrowUp, Inbox } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ITicket } from '../../types';
import { EmptyState } from '../EmptyState';
import { Initials } from './Initials';
import { sortTickets, type TicketSort } from './ticket.sort';
import { KindIcon, PriorityIcon, StatusIcon } from './TicketIcons';

const COLUMNS = ['kind', 'key', 'title', 'status', 'assignee', 'priority', 'changed'] as const;

/** Issue table like Jira; a tap on a column header sorts. */
export const TicketTable: React.FC<{ tickets: ITicket[]; onOpen: (id: string) => void }> = ({
  tickets,
  onOpen,
}) => {
  const { t, i18n } = useTranslation('admin-planning');
  const [sort, setSort] = useState<TicketSort>({ by: 'changed', down: true });
  const toggle = (by: TicketSort['by']) =>
    setSort(current => ({ by, down: current.by === by ? !current.down : by === 'changed' }));

  if (!tickets.length) {
    return <EmptyState icon={Inbox} title={t('ticket.empty')} />;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border/50">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50">
            {COLUMNS.map(column => (
              <TableHead
                key={column}
                aria-sort={sort.by !== column ? undefined : sort.down ? 'descending' : 'ascending'}
              >
                <button
                  type="button"
                  onClick={() => toggle(column)}
                  className="flex cursor-pointer items-center gap-1 whitespace-nowrap"
                >
                  {t(`field.${column}`)}
                  {sort.by === column &&
                    (sort.down ? (
                      <ArrowDown aria-hidden className="size-3" />
                    ) : (
                      <ArrowUp aria-hidden className="size-3" />
                    ))}
                </button>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortTickets(tickets, sort).map(row => (
            <TableRow
              key={row.id}
              className="cursor-pointer border-border/50"
              onClick={() => onOpen(row.id)}
            >
              <TableCell>
                <KindIcon kind={row.kind} />
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                T-{row.number}
              </TableCell>
              <TableCell className="min-w-48">
                <button type="button" className="cursor-pointer text-left font-medium">
                  {row.title}
                </button>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="gap-1 border-border/50 whitespace-nowrap">
                  <StatusIcon status={row.status} className="size-3.5" />
                  {t(`status.${row.status}`)}
                </Badge>
              </TableCell>
              <TableCell>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <Initials name={row.assignee?.alias} />
                  {row.assignee?.alias ?? t('unassigned')}
                </span>
              </TableCell>
              <TableCell>
                <PriorityIcon priority={row.priority} />
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {new Date(row.changedAt).toLocaleDateString(i18n.language)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
