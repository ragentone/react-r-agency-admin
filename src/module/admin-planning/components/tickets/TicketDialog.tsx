import { AdminConfirm, AdminLoadState } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui/shad-cn/components/dialog.tsx';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../../api';
import { useTicket } from '../../hooks/use-ticket';
import type { IPerson, ITicket } from '../../types';
import { TicketActivity } from './TicketActivity';
import { TicketDuplicates } from './TicketDuplicates';
import { TicketFields } from './TicketFields';
import { KindIcon } from './TicketIcons';
import { TicketText } from './TicketText';

interface ITicketDialogProps {
  open: boolean;
  id: string;
  admins: IPerson[];
  /** All tickets, for the duplicates. */
  tickets: ITicket[];
  onOpen: (id: string) => void;
  onClose: () => void;
  onChanged: () => void;
}

/** Issue view like Jira: centred dialog from `md`, full screen on phones. */
export const TicketDialog: React.FC<ITicketDialogProps> = ({
  open,
  id,
  admins,
  tickets,
  onOpen,
  onClose,
  onChanged,
}) => {
  const { t } = useTranslation('admin-planning');
  const { detail, busy, update, comment, toPlan } = useTicket(id, onChanged);
  const [confirm, setConfirm] = useState(false);
  const ticket = detail?.ticket;

  const remove = async () => {
    const result = await PlanningApi.removeTicket(id);
    if (!result.success) {
      toast.error(t('failed'));
      return;
    }
    onChanged();
    onClose();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={next => !next && onClose()}>
        <DialogContent className="flex h-dvh max-w-none flex-col gap-0 overflow-hidden border-border/50 p-0 md:h-[85dvh] md:max-w-4xl md:rounded-xl">
          <header className="flex items-center gap-2 border-b border-border/50 py-2 pr-12 pl-4 text-sm text-muted-foreground">
            <span>{t('title')} /</span>
            {ticket && <KindIcon kind={ticket.kind} />}
            <DialogTitle className="text-sm font-medium">
              {ticket ? `T-${ticket.number}` : t('ticket.one')}
            </DialogTitle>
            <DialogDescription className="sr-only">{ticket?.title}</DialogDescription>
            {ticket && (
              <Button
                type="button"
                variant="ghost"
                size="icon-md"
                className="ml-auto"
                aria-label={t('delete')}
                onClick={() => setConfirm(true)}
              >
                <Trash2 aria-hidden />
              </Button>
            )}
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {!ticket ? (
              <AdminLoadState
                error={detail && !detail.success ? t('error') : null}
                onRetry={onClose}
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_17rem]">
                <div className="flex min-w-0 flex-col gap-6">
                  <TicketText
                    key={ticket.id}
                    ticket={ticket}
                    image={detail?.image ?? null}
                    busy={busy}
                    onSave={update}
                    onToPlan={() => void toPlan()}
                  />
                  <TicketDuplicates
                    ticket={ticket}
                    tickets={tickets}
                    onOpen={onOpen}
                    onChanged={onChanged}
                    onMerged={onClose}
                  />
                  <TicketActivity
                    entries={detail?.entries ?? []}
                    canReply={ticket.origin === 'user'}
                    busy={busy}
                    onSend={comment}
                  />
                </div>
                <TicketFields ticket={ticket} admins={admins} busy={busy} onSave={update} />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      <AdminConfirm
        open={confirm}
        onOpenChange={setConfirm}
        title={t('ticket.deleteTitle')}
        description={t('deleteText')}
        confirmLabel={t('delete')}
        destructive
        onConfirm={remove}
      />
    </>
  );
};
