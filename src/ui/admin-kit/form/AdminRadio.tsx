import { cn } from '@ui/lib/utils';
import { RadioGroup, RadioGroupItem } from '@ui/shad-cn/components/radio-group.tsx';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminRadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface IAdminRadioProps extends IAdminFieldProps {
  id?: string;
  name?: string;
  value: string;
  options: IAdminRadioOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

/** Exactly one of several options. Each option is a tappable row (min. 48 px), the selected one is outlined. */
export const AdminRadio: React.FC<IAdminRadioProps> = ({
  id,
  name,
  value,
  options,
  onChange,
  disabled,
  label,
  description,
  error,
  required,
}) => {
  const generated = useId();
  const groupId = id ?? generated;
  return (
    <AdminField
      id={groupId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <RadioGroup
        name={name}
        value={value}
        onValueChange={next => onChange(String(next))}
        disabled={disabled}
        aria-invalid={!!error || undefined}
        className="gap-2"
      >
        {options.map(option => {
          const itemId = `${groupId}-${option.value}`;
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              htmlFor={itemId}
              className={cn(
                'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3',
                checked ? 'border-foreground' : error ? 'border-destructive' : 'border-border/50',
                (disabled || option.disabled) && 'pointer-events-none opacity-50'
              )}
            >
              <RadioGroupItem id={itemId} value={option.value} disabled={option.disabled} />
              <span className="min-w-0 flex-1">
                <span className="block text-body font-bold">{option.label}</span>
                {option.description && (
                  <span className="block text-caption text-muted-foreground">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </RadioGroup>
    </AdminField>
  );
};
