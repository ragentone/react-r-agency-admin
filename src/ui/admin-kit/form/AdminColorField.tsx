import { cn } from '@ui/lib/utils';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminColorFieldProps extends IAdminFieldProps {
  id?: string;
  /** Hex value, e.g. `#000000`. */
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

/** Colour as a swatch plus the hex value, both editable. Same 48 px height as the other fields. */
export const AdminColorField: React.FC<IAdminColorFieldProps> = ({
  id,
  value,
  onChange,
  disabled,
  className,
  label,
  description,
  error,
  required,
}) => {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <AdminField
      id={inputId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <div className={cn('flex items-center gap-2', className)}>
        <input
          type="color"
          aria-label={label}
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#000000'}
          disabled={disabled}
          onChange={event => onChange(event.target.value)}
          className="size-12 shrink-0 cursor-pointer rounded-xl border border-border/50 bg-transparent p-1 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Input
          id={inputId}
          value={value}
          disabled={disabled}
          aria-invalid={!!error || undefined}
          onChange={event => onChange(event.target.value)}
          placeholder="#000000"
          className={cn(
            'h-12 rounded-xl border-border/50 font-mono',
            error && 'border-destructive'
          )}
        />
      </div>
    </AdminField>
  );
};
