import { cn } from '@ui/lib/utils';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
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
import { Check, ChevronDown } from 'lucide-react';
import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IAdminSelectOption } from '../display/AdminSearchSelect';
import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminMultiSelectProps extends IAdminFieldProps {
  id?: string;
  value: string[];
  options: IAdminSelectOption[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/** Several choices: selected values as chips, the list with search and check marks. */
export const AdminMultiSelect: React.FC<IAdminMultiSelectProps> = ({
  id,
  value,
  options,
  onChange,
  placeholder,
  disabled,
  className,
  label,
  description,
  error,
  required,
}) => {
  const { t } = useTranslation('base');
  const generated = useId();
  const triggerId = id ?? generated;
  const [open, setOpen] = useState(false);
  const selected = options.filter(option => value.includes(option.value));

  const toggle = (optionValue: string) =>
    onChange(
      value.includes(optionValue)
        ? value.filter(item => item !== optionValue)
        : [...value, optionValue]
    );

  return (
    <AdminField
      id={triggerId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={triggerId}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-invalid={!!error || undefined}
            disabled={disabled}
            className={cn(
              'h-auto min-h-12 w-full justify-between rounded-xl border-border/50 bg-transparent px-3 py-2 font-normal',
              error && 'border-destructive',
              className
            )}
          >
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1 text-left">
              {selected.length === 0 && (
                <span className="text-muted-foreground">
                  {placeholder ?? t('adminKit.select.pick')}
                </span>
              )}
              {selected.map(option => (
                <Badge key={option.value} variant="secondary">
                  {option.label}
                </Badge>
              ))}
            </span>
            <ChevronDown className="size-4 shrink-0 opacity-60" aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) border-border/50 p-0"
        >
          <Command>
            <CommandInput placeholder={t('adminKit.select.search')} />
            <CommandList>
              <CommandEmpty>{t('adminKit.select.empty')}</CommandEmpty>
              <CommandGroup>
                {options.map(option => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => toggle(option.value)}
                    className="min-h-11"
                  >
                    <Check
                      className={cn(
                        'size-4',
                        value.includes(option.value) ? 'opacity-100' : 'opacity-0'
                      )}
                      aria-hidden
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </AdminField>
  );
};
