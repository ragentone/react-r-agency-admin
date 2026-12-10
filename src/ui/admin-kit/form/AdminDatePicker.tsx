import { DatePicker } from '@ui/components/DatePicker';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminDatePickerProps extends IAdminFieldProps {
  id?: string;
  value?: Date;
  onChange: (value: Date | undefined) => void;
  /** Drawer title with the calendar. Already translated. */
  title: string;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

/** Date field in the admin frame. The calendar opens in a drawer (`DatePicker`), not a popover. */
export const AdminDatePicker: React.FC<IAdminDatePickerProps> = ({
  id,
  value,
  onChange,
  title,
  placeholder,
  disabled,
  minDate,
  maxDate,
  label,
  description,
  error,
  required,
}) => {
  const generated = useId();
  return (
    <AdminField
      id={id ?? generated}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <DatePicker
        value={value}
        onChange={onChange}
        title={title}
        placeholder={placeholder}
        disabled={disabled}
        minDate={minDate}
        maxDate={maxDate}
        className={
          error ? 'h-12 rounded-xl border-destructive' : 'h-12 rounded-xl border-border/50'
        }
      />
    </AdminField>
  );
};
