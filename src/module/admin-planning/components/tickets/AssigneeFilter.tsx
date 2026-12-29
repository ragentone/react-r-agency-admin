import { cn } from '@ui/lib/utils';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui/shad-cn/components/popover.tsx';
import { Check } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IPerson, ITicket } from '../../types';
import { AVATARS_MAX, orderAdmins } from './assignee.order';
import { Initials } from './Initials';

/** People as avatars like in Jira: a few in the bar, the rest in a list with search. */
export const AssigneeFilter: React.FC<{
  admins: IPerson[];
  tickets: ITicket[];
  myId: string | null;
  selected: string;
  onPick: (id: string) => void;
}> = ({ admins, tickets, myId, selected, onPick }) => {
  const { t } = useTranslation('admin-planning');
  const [open, setOpen] = useState(false);
  const ordered = orderAdmins(admins, tickets, myId, selected);
  const rest = ordered.length - AVATARS_MAX;

  return (
    <div className="flex items-center -space-x-1">
      {ordered.slice(0, AVATARS_MAX).map(admin => (
        <button
          key={admin.id}
          type="button"
          aria-label={admin.alias}
          aria-pressed={selected === admin.id}
          onClick={() => onPick(admin.id)}
          className={cn(
            'relative cursor-pointer rounded-full border-2 border-background',
            selected === admin.id && 'z-10 border-foreground'
          )}
        >
          <Initials name={admin.alias} className="size-8" />
        </button>
      ))}
      {rest > 0 && (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={t('filter.more', { count: rest })}
              className="relative flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-semibold"
            >
              +{rest}
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-64 border-border/50 p-0">
            <Command>
              <CommandInput placeholder={t('filter.searchPerson')} />
              <CommandList className="max-h-80">
                <CommandEmpty>{t('filter.noPerson')}</CommandEmpty>
                {[...admins]
                  .sort((a, b) => a.alias.localeCompare(b.alias))
                  .map(admin => (
                    <CommandItem
                      key={admin.id}
                      value={`${admin.alias} ${admin.id}`}
                      className="min-h-10 gap-2"
                      onSelect={() => {
                        onPick(admin.id);
                        setOpen(false);
                      }}
                    >
                      <Initials name={admin.alias} />
                      <span className="truncate">{admin.alias}</span>
                      {selected === admin.id && <Check aria-hidden className="ml-auto size-4" />}
                    </CommandItem>
                  ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
};
