import { AdminLoadState } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDrawer } from '../../hooks/use-drawer';
import { useTickets } from '../../hooks/use-tickets';
import { matches, NO_FILTER } from './ticket.filter';
import { TicketBoard } from './TicketBoard';
import { TicketCreateDrawer } from './TicketCreateDrawer';
import { TicketDialog } from './TicketDialog';
import { TicketTable } from './TicketTable';
import { TicketToolbar } from './TicketToolbar';

/** Tickets like Jira: board or list, filters, create, details in a drawer. */
export const TicketsArea: React.FC = () => {
  const { t } = useTranslation('admin-planning');
  const { tickets, admins, failed, reload, move, create } = useTickets();
  const [view, setView] = useState('board');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(NO_FILTER);
  const detail = useDrawer<string>();
  const creating = useDrawer<true>();
  const shown = tickets?.filter(ticket => matches(ticket, query, filter)) ?? null;

  return (
    <div className="flex flex-col gap-3 md:min-h-0 md:flex-1">
      <TicketToolbar
        query={query}
        onQuery={setQuery}
        filter={filter}
        onFilter={setFilter}
        view={view}
        onView={setView}
        admins={admins}
        tickets={tickets ?? []}
        onCreate={() => creating.show(true)}
      />
      {!shown || failed ? (
        <AdminLoadState error={failed ? t('error') : null} onRetry={() => void reload()} />
      ) : view === 'board' ? (
        <TicketBoard
          tickets={shown}
          onOpen={detail.show}
          onMove={(ticket, status) => void move(ticket, status)}
          onQuickCreate={(title, status) => create({ title, status })}
        />
      ) : (
        <TicketTable tickets={shown} onOpen={detail.show} />
      )}
      {detail.value && (
        <TicketDialog
          key={detail.run}
          open={detail.open}
          id={detail.value}
          admins={admins}
          onClose={detail.hide}
          onChanged={() => void reload()}
        />
      )}
      {creating.value && (
        <TicketCreateDrawer
          key={creating.run}
          open={creating.open}
          admins={admins}
          onCreate={create}
          onClose={creating.hide}
        />
      )}
    </div>
  );
};
