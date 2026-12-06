import { ResponsivePopover } from '@core/editor/shared';
import { cn } from '@ui/lib/utils';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Field, FieldDescription, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Check, ChevronsUpDown } from 'lucide-react';
import React, { useState } from 'react';

import type { IShopOption } from '../channel.options';

/** Several choices with search. Chips show the picks; the list opens as a popover (sheet on phones). */
export const ShopMultiSelect: React.FC<{
  id: string;
  label: string;
  hint?: string;
  options: IShopOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
  searchPlaceholder: string;
  emptyText: string;
}> = ({ id, label, hint, options, value, onChange, placeholder, searchPlaceholder, emptyText }) => {
  const [open, setOpen] = useState(false);
  const labelOf = new Map(options.map(option => [option.value, option.label] as const));
  const toggle = (code: string) =>
    onChange(value.includes(code) ? value.filter(entry => entry !== code) : [...value, code]);

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <ResponsivePopover
        open={open}
        onOpenChange={setOpen}
        title={label}
        trigger={
          <button
            id={id}
            type="button"
            aria-haspopup="listbox"
            className="flex min-h-12 w-full flex-wrap items-center gap-1.5 rounded-xl border border-border/50 px-3 py-2 text-left text-base"
          >
            {value.length === 0 && <span className="text-muted-foreground">{placeholder}</span>}
            {value.map(code => (
              <span
                key={code}
                className="rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground"
              >
                {labelOf.get(code) ?? code}
              </span>
            ))}
            <ChevronsUpDown
              className="ml-auto size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </button>
        }
      >
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map(option => (
                <CommandItem
                  key={option.value}
                  value={`${option.value} ${option.label}`}
                  onSelect={() => toggle(option.value)}
                  className="min-h-11"
                >
                  <Check
                    className={cn(
                      'size-4 shrink-0',
                      value.includes(option.value) ? 'opacity-100' : 'opacity-0'
                    )}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 truncate">{option.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </ResponsivePopover>
      {hint && <FieldDescription>{hint}</FieldDescription>}
    </Field>
  );
};
