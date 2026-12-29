import { AdminConfirm, AdminSearchSelect } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Copy, Unlink } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../../api';
import type { IResult, ITicket } from '../../types';
import { FieldLabel } from './FieldLabel';

const name = (ticket: ITicket) => `T-${ticket.number} · ${ticket.title}`;

/** Merge double reports: a duplicate leaves the board and follows the main ticket. */
export const TicketDuplicates: React.FC<{
  ticket: ITicket;
  tickets: ITicket[];
  onOpen: (id: string) => void;
  onChanged: () => void;
  /** The ticket is a duplicate now. */
  onMerged: () => void;
}> = ({ ticket, tickets, onOpen, onChanged, onMerged }) => {
  const { t } = useTranslation('admin-planning');
  const [target, setTarget] = useState<ITicket | null>(null);
  const duplicates = tickets.filter(item => item.duplicateOf === ticket.id);
  const main = tickets.find(
    item => item.id === tickets.find(self => self.id === ticket.id)?.duplicateOf
  );
  const targets = tickets.filter(item => item.id !== ticket.id && !item.duplicateOf);

  const done = async (request: Promise<IResult>, after?: () => void) => {
    if (!(await request).success) {
      toast.error(t('failed'));
      return;
    }
    onChanged();
    after?.();
  };

  const row = (item: ITicket, linked: ITicket) => (
    <li key={item.id} className="flex items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        className="min-w-0 flex-1 justify-start font-normal"
        onClick={() => onOpen(item.id)}
      >
        <span className="truncate">{name(item)}</span>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-md"
        aria-label={t('merge.unlink')}
        onClick={() => void done(PlanningApi.unmerge(linked.id))}
      >
        <Unlink aria-hidden className="size-4" />
      </Button>
    </li>
  );

  return (
    <section className="flex flex-col gap-2">
      <FieldLabel icon={Copy} text={t(main ? 'merge.duplicateOf' : 'merge.title')} />
      {main ? (
        <ul>{row(main, ticket)}</ul>
      ) : (
        <>
          {duplicates.length > 0 && <ul>{duplicates.map(item => row(item, item))}</ul>}
          <AdminSearchSelect
            value=""
            onChange={id => setTarget(targets.find(item => item.id === id) ?? null)}
            options={targets.map(item => ({ value: item.id, label: name(item) }))}
            placeholder={t('merge.pick')}
          />
        </>
      )}
      <AdminConfirm
        open={Boolean(target)}
        onOpenChange={next => !next && setTarget(null)}
        title={t('merge.confirmTitle')}
        description={t('merge.confirmText', { target: target ? name(target) : '' })}
        confirmLabel={t('merge.confirm')}
        onConfirm={async () => {
          if (target) await done(PlanningApi.merge(ticket.id, target.id), onMerged);
          setTarget(null);
        }}
      />
    </section>
  );
};
