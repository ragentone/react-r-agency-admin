import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui/shad-cn/components/popover.tsx';
import { ChevronsUpDownIcon } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { zonesOf } from './zones';

/** Time zone of one language: a searchable list, at most 320px high. Picking a zone saves it. */
export const LocaleZoneSelect: React.FC<{
  value: string;
  disabled: boolean;
  label: string;
  onChange: (zone: string) => void;
}> = ({ value, disabled, label, onChange }) => {
  const { t } = useTranslation('admin-locales');
  const [open, setOpen] = useState(false);
  const zones = useMemo(() => zonesOf(value), [value]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label={label}
          disabled={disabled}
          className="h-10 w-full justify-between rounded-xl border-border/50 font-normal sm:w-72"
        >
          <span className="truncate">{value}</span>
          <ChevronsUpDownIcon className="size-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder={t('zoneSearch')} />
          <CommandList className="max-h-[320px]">
            <CommandEmpty>{t('zoneEmpty')}</CommandEmpty>
            <CommandGroup>
              {zones.map(zone => (
                <CommandItem
                  key={zone}
                  value={zone}
                  onSelect={() => {
                    setOpen(false);
                    if (zone !== value) onChange(zone);
                  }}
                >
                  {zone}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
