import { cn } from '@ui/lib/utils';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui/shad-cn/components/popover.tsx';
import { Check, ChevronDown } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export interface IAdminSelectOption {
  value: string;
  label: string;
}

export interface IAdminSearchSelectProps {
  id?: string;
  value: string;
  options: IAdminSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  invalid?: boolean;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

/** Single choice with search. The list is at most 320 px high and scrolls. */
export const AdminSearchSelect: React.FC<IAdminSearchSelectProps> = ({
  id,
  value,
  options,
  onChange,
  disabled,
  placeholder,
  searchPlaceholder,
  emptyText,
  invalid,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
}) => {
  const { t } = useTranslation('base');
  const [open, setOpen] = useState(false);
  const current = options.find(option => option.value === value);
  const pick = placeholder ?? t('adminKit.select.pick');

  return (
    <Popover open={open} onOpenChange={next => setOpen(!disabled && next)}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-expanded={open}
          aria-invalid={invalid || undefined}
          className={cn(
            'flex h-12 w-full items-center justify-between gap-2 rounded-xl border border-border/50 bg-transparent px-3 text-left text-base disabled:opacity-50',
            invalid && 'border-destructive',
            className
          )}
        >
          <span className={cn('truncate', !current && 'text-muted-foreground')}>
            {current?.label ?? pick}
          </span>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-52 border-border/50 p-0"
      >
        <Command>
          <CommandInput placeholder={searchPlaceholder ?? t('adminKit.select.search')} />
          <CommandList className="max-h-80">
            <CommandEmpty>{emptyText ?? t('adminKit.select.empty')}</CommandEmpty>
            {options.map(option => (
              <CommandItem
                key={option.value}
                value={`${option.value} ${option.label}`}
                onSelect={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className="min-h-11"
              >
                <Check
                  className={cn(
                    'size-4 shrink-0',
                    option.value === value ? 'opacity-100' : 'opacity-0'
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
