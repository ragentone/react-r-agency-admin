import { AdminSearchSelect } from '@ui/admin-kit';
import { UserRound } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IPerson, ITicket, Values } from '../../types';

/** „Zugewiesen“ in the details box, with search. */
export const AssigneeRow: React.FC<{
  ticket: ITicket;
  admins: IPerson[];
  busy: boolean;
  onSave: (values: Values) => Promise<boolean>;
}> = ({ ticket, admins, busy, onSave }) => {
  const { t } = useTranslation('admin-planning');
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <UserRound aria-hidden className="size-4" />
        {t('field.assignee')}
      </span>
      <AdminSearchSelect
        aria-label={t('field.assignee')}
        value={ticket.assignee?.id ?? 'none'}
        disabled={busy}
        className="h-9 border-transparent text-sm hover:bg-muted/50"
        options={[
          { value: 'none', label: t('unassigned') },
          ...admins.map(admin => ({ value: admin.id, label: admin.alias })),
        ]}
        onChange={next => void onSave({ assigneeId: next === 'none' ? '' : next })}
      />
    </div>
  );
};
