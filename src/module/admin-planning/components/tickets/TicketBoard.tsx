import { AdminTabsBar } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { BOARD_DONE_MAX } from '../../const';
import { STATUS_ICONS } from '../../icons';
import { type ITicket, TICKET_STATUS, type TicketStatus } from '../../types';
import { TicketColumn } from './TicketColumn';

interface ITicketBoardProps {
  tickets: ITicket[];
  onOpen: (id: string) => void;
  onMove: (ticket: ITicket, status: TicketStatus) => void;
  onQuickCreate: (title: string, status: TicketStatus) => Promise<boolean>;
}

/** Four columns with drag and drop from `md`, on phones one column per tab. */
export const TicketBoard: React.FC<ITicketBoardProps> = ({ tickets, onMove, ...rest }) => {
  const { t } = useTranslation('admin-planning');
  const [tab, setTab] = useState<string>('new');
  const of = (status: TicketStatus) => {
    const rows = tickets.filter(ticket => ticket.status === status);
    return status === 'done' ? rows.slice(0, BOARD_DONE_MAX) : rows;
  };
  const drop = (id: string, status: TicketStatus) => {
    const ticket = tickets.find(item => item.id === id);
    if (ticket) onMove(ticket, status);
  };
  const column = (status: TicketStatus) => (
    <TicketColumn status={status} tickets={of(status)} onMove={onMove} onDropId={drop} {...rest} />
  );

  return (
    <>
      <Tabs value={tab} onValueChange={setTab} className="flex flex-col gap-3 md:hidden">
        <AdminTabsBar
          label={t('view.board')}
          fill
          tabs={TICKET_STATUS.map(status => ({
            value: status,
            label: t(`status.${status}`),
            icon: STATUS_ICONS[status],
            count: of(status).length,
          }))}
        />
        {TICKET_STATUS.map(status => (
          <TabsContent key={status} value={status} className="mt-0">
            {column(status)}
          </TabsContent>
        ))}
      </Tabs>
      <div className="hidden grid-cols-4 gap-3 md:grid md:min-h-60 md:flex-1 md:grid-rows-[minmax(0,1fr)]">
        {TICKET_STATUS.map(status => (
          <React.Fragment key={status}>{column(status)}</React.Fragment>
        ))}
      </div>
    </>
  );
};
