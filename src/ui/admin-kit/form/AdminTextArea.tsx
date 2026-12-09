import { cn } from '@ui/lib/utils';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export type IAdminTextAreaProps = React.ComponentProps<typeof Textarea> & IAdminFieldProps;

/** Multi-line input of the admin forms. With `maxLength` and a string `value` it shows a counter. */
export const AdminTextArea: React.FC<IAdminTextAreaProps> = ({
  label,
  description,
  error,
  required,
  id,
  className,
  ...rest
}) => {
  const generated = useId();
  const areaId = id ?? generated;
  const counter =
    rest.maxLength && typeof rest.value === 'string' ? (
      <span className="text-right text-caption tabular-nums text-muted-foreground">
        {rest.value.length}/{rest.maxLength}
      </span>
    ) : null;
  return (
    <AdminField
      id={areaId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <Textarea
        {...rest}
        id={areaId}
        required={required}
        aria-invalid={!!error || undefined}
        className={cn('min-h-28 rounded-xl border-border/50 px-3 py-3', className)}
      />
      {counter}
    </AdminField>
  );
};
