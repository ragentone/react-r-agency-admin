import { Button } from '@ui/shad-cn/components/button.tsx';
import { Ticket } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../../admin-planning/api';
import type { IDebugReport } from '../types';
import { ticketFromReport } from '../utils/ticket';

/** Creates a bug ticket in „Planung“ from this report (once per opening). */
export const DebugTicketButton: React.FC<{ report: IDebugReport }> = ({ report }) => {
  const { t } = useTranslation('admin-debug');
  const [busy, setBusy] = useState(false);
  const [number, setNumber] = useState<number | null>(null);

  const create = async () => {
    setBusy(true);
    const result = await PlanningApi.createTicket(ticketFromReport(report));
    setBusy(false);
    if (!result.success || !result.ticket) {
      toast.error(t('ticket.failed'));
      return;
    }
    setNumber(result.ticket.number);
    toast.success(t('ticket.created', { key: `T-${result.ticket.number}` }));
  };

  return (
    <Button
      type="button"
      size="xl"
      fullWidth
      isLoading={busy}
      disabled={number !== null}
      onClick={() => void create()}
    >
      <Ticket aria-hidden />
      {number === null ? t('ticket.create') : t('ticket.created', { key: `T-${number}` })}
    </Button>
  );
};
