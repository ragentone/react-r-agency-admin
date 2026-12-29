import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { CalendarDays, ChevronDown, Flag, LayoutGrid, Tag } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  DEV_AREAS,
  type IPerson,
  type ITicket,
  TICKET_KINDS,
  TICKET_PRIORITIES,
  TICKET_STATUS,
  type Values,
} from '../../types';
import { AssigneeRow } from './AssigneeRow';
import { CompactSelect } from './CompactSelect';
import { DueField } from './DueField';
import { optionLabel } from './option.label';
import { StatusIcon } from './TicketIcons';
import { TicketMeta } from './TicketMeta';

const FIELD_ICONS = { priority: Flag, kind: Tag, area: LayoutGrid };

interface ITicketFieldsProps {
  ticket: ITicket;
  admins: IPerson[];
  busy: boolean;
  onSave: (values: Values) => Promise<boolean>;
}

/** Right column: status button and the „Details“ box; every change is saved at once. */
export const TicketFields: React.FC<ITicketFieldsProps> = ({ ticket, admins, busy, onSave }) => {
  const { t } = useTranslation('admin-planning');
  const options = (values: readonly string[], set: 'priority' | 'kind' | 'area') =>
    values.map(value => ({ value, label: optionLabel(set, value, t(`${set}.${value}`)) }));
  const row = (
    key: keyof typeof FIELD_ICONS,
    value: string,
    list: { value: string; label: React.ReactNode }[],
    save: (next: string) => Values
  ) => (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        {React.createElement(FIELD_ICONS[key], { className: 'size-4', 'aria-hidden': true })}
        {t(`field.${key}`)}
      </span>
      <CompactSelect
        label={t(`field.${key}`)}
        value={value}
        options={list}
        disabled={busy}
        className="border-transparent hover:bg-muted/50"
        onChange={next => void onSave(save(next))}
      />
    </div>
  );
  const none = (next: string) => (next === 'none' ? '' : next);

  return (
    <aside className="order-first flex flex-col gap-3 md:order-none md:self-start">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" disabled={busy} className="w-fit">
            <StatusIcon status={ticket.status} />
            {t(`status.${ticket.status}`)}
            <ChevronDown aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuRadioGroup
            value={ticket.status}
            onValueChange={status => void onSave({ status })}
          >
            {TICKET_STATUS.map(status => (
              <DropdownMenuRadioItem key={status} value={status} className="min-h-10 gap-2">
                <StatusIcon status={status} />
                {t(`status.${status}`)}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex flex-col gap-1 rounded-lg border border-border/50 p-3">
        <h3 className="pb-1 text-sm font-semibold">{t('field.details')}</h3>
        <AssigneeRow ticket={ticket} admins={admins} busy={busy} onSave={onSave} />
        {row('priority', ticket.priority, options(TICKET_PRIORITIES, 'priority'), priority => ({
          priority,
        }))}
        {row('kind', ticket.kind, options(TICKET_KINDS, 'kind'), kind => ({ kind }))}
        {row('area', ticket.area || 'none', options(['none', ...DEV_AREAS], 'area'), next => ({
          area: none(next),
        }))}
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays aria-hidden className="size-4" />
            {t('field.due')}
          </span>
          <DueField
            label={t('field.due')}
            value={ticket.dueDate}
            disabled={busy}
            className="h-9 border-transparent text-sm"
            onChange={dueDate => void onSave({ dueDate })}
          />
        </div>
        <TicketMeta ticket={ticket} />
      </div>
    </aside>
  );
};
