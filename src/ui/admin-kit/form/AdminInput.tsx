import { cn } from '@ui/lib/utils';
import { Input, type InputProps } from '@ui/shad-cn/components/input.tsx';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export type IAdminInputProps = Omit<InputProps, 'size'> & IAdminFieldProps;

/** Text input of the admin forms: 48 px high, `rounded-xl`, thin border, optional label and error. */
export const AdminInput: React.FC<IAdminInputProps> = ({
  label,
  description,
  error,
  required,
  id,
  className,
  ...rest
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
      <Input
        {...rest}
        id={inputId}
        size="xl"
        required={required}
        aria-invalid={!!error || undefined}
        className={cn('border-border/50', className)}
      />
    </AdminField>
  );
};
