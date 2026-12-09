import { cn } from '@ui/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React, { useId } from 'react';

import { AdminSearchSelect, type IAdminSelectOption } from '../display/AdminSearchSelect';
import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminSelectProps extends IAdminFieldProps {
  id?: string;
  value: string;
  options: IAdminSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Long lists (countries, time zones): search field in the list. */
  searchable?: boolean;
  className?: string;
}

/** Single choice of the admin forms: 48 px trigger, `rounded-xl`, thin border. */
export const AdminSelect: React.FC<IAdminSelectProps> = ({
  id,
  value,
  options,
  onChange,
  placeholder,
  disabled,
  searchable,
  className,
  label,
  description,
  error,
  required,
}) => {
  const generated = useId();
  const selectId = id ?? generated;
  return (
    <AdminField
      id={selectId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      {searchable ? (
        <AdminSearchSelect
          id={selectId}
          value={value}
          options={options}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          invalid={!!error}
          className={className}
        />
      ) : (
        <Select value={value} onValueChange={onChange} disabled={disabled}>
          <SelectTrigger
            id={selectId}
            aria-invalid={!!error || undefined}
            className={cn(
              'h-12 rounded-xl border-border/50 bg-transparent px-3 text-base shadow-none',
              error && 'border-destructive',
              className
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map(option => (
              <SelectItem key={option.value} value={option.value} className="min-h-11">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </AdminField>
  );
};
