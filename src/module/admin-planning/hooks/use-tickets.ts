import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../api';
import type { IPerson, ITicket, TicketStatus, Values } from '../types';

/** All tickets for board and list; `tickets: null` while loading. */
export const useTickets = () => {
  const { t } = useTranslation('admin-planning');
  const [tickets, setTickets] = useState<ITicket[] | null>(null);
  const [admins, setAdmins] = useState<IPerson[]>([]);
  const [failed, setFailed] = useState(false);

  const reload = useCallback(
    () =>
      PlanningApi.tickets().then(result => {
        setFailed(!result.success);
        if (!result.success) return;
        setTickets(result.tickets ?? []);
        setAdmins(result.admins ?? []);
      }),
    []
  );

  useEffect(() => {
    void reload();
  }, [reload]);

  /** Board: the card moves at once, a failure brings it back. */
  const move = async (ticket: ITicket, status: TicketStatus) => {
    if (ticket.status === status) return;
    const set = (next: TicketStatus) =>
      setTickets(
        rows => rows?.map(row => (row.id === ticket.id ? { ...row, status: next } : row)) ?? rows
      );
    set(status);
    const result = await PlanningApi.updateTicket(ticket.id, { status });
    if (!result.success) {
      set(ticket.status);
      toast.error(t('failed'));
    }
  };

  const create = async (values: Values): Promise<boolean> => {
    const result = await PlanningApi.createTicket(values);
    if (!result.success) {
      toast.error(t(result.error === 'image' ? 'imageFailed' : 'failed'));
      return false;
    }
    await reload();
    return true;
  };

  return { tickets, admins, failed, reload, move, create };
};
