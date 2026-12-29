import { useAuthStore } from '@core/auth/auth.store.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import { List, Plus, SquareKanban, UserRound } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IPerson, type ITicket, TICKET_KINDS, TICKET_PRIORITIES } from '../../types';
import { AssigneeFilter } from './AssigneeFilter';
import { CompactSelect } from './CompactSelect';
import { Initials } from './Initials';
import { optionLabel } from './option.label';
import type { ITicketFilter } from './ticket.filter';

interface ITicketToolbarProps {
  query: string;
  onQuery: (value: string) => void;
  filter: ITicketFilter;
  onFilter: (filter: ITicketFilter) => void;
  view: string;
  onView: (view: string) => void;
  admins: IPerson[];
  /** For the order of the avatars. */
  tickets: ITicket[];
  onCreate: () => void;
}

/** Jira bar: search, people as avatars, quick filters, view and „Erstellen“. */
export const TicketToolbar: React.FC<ITicketToolbarProps> = props => {
  const { t } = useTranslation('admin-planning');
  const { filter, onFilter, admins, view, onView } = props;
  const myId = useAuthStore(state => state.userMeta?.id ?? null);
  const pick = (id: string) =>
    onFilter({ ...filter, assignee: filter.assignee === id ? 'all' : id });
  const select = (key: 'kind' | 'priority', values: readonly string[]) => (
    <CompactSelect
      className="w-auto gap-2"
      label={t(`field.${key}`)}
      value={filter[key]}
      onChange={value => onFilter({ ...filter, [key]: value })}
      options={[
        { value: 'all', label: t(`filter.${key}`) },
        ...values.map(value => ({ value, label: optionLabel(key, value, t(`${key}.${value}`)) })),
      ]}
    />
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="search"
        value={props.query}
        aria-label={t('ticket.search')}
        placeholder={t('ticket.search')}
        className="w-full border-border/50 sm:w-56"
        onChange={event => props.onQuery(event.target.value)}
      />
      <AssigneeFilter
        admins={admins}
        tickets={props.tickets}
        myId={myId}
        selected={filter.assignee}
        onPick={pick}
      />
      {myId && (
        <Button
          type="button"
          variant={filter.assignee === myId ? 'default' : 'outline'}
          className="border-border/50"
          aria-pressed={filter.assignee === myId}
          onClick={() => pick(myId)}
        >
          <UserRound aria-hidden />
          {t('filter.mine')}
        </Button>
      )}
      {select('kind', TICKET_KINDS)}
      {select('priority', TICKET_PRIORITIES)}
      <ToggleGroup
        type="single"
        value={view}
        onValueChange={next => next && onView(next)}
        aria-label={t('view.label')}
        className="rounded-xl border border-border/50 p-0.5"
      >
        <ToggleGroupItem value="board" className="gap-1.5">
          <SquareKanban aria-hidden className="size-4" />
          {t('view.board')}
        </ToggleGroupItem>
        <ToggleGroupItem value="list" className="gap-1.5">
          <List aria-hidden className="size-4" />
          {t('view.list')}
        </ToggleGroupItem>
      </ToggleGroup>
      <Button type="button" className="ml-auto" onClick={props.onCreate}>
        <Plus aria-hidden />
        {t('ticket.newLong')}
      </Button>
    </div>
  );
};
