import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';

export interface IAdminFieldProps {
  /** Visible label above the control. Placeholders do not replace it. */
  label?: string;
  description?: string;
  /** Already translated error text; also marks the field invalid. */
  error?: string | null;
  required?: boolean;
}

/** Label above, control in the middle, hint or error below: the frame of every form field. */
export const AdminField: React.FC<IAdminFieldProps & { id: string; children: React.ReactNode }> = ({
  id,
  label,
  description,
  error,
  required,
  children,
}) => {
  if (!label && !description && !error) return <>{children}</>;
  return (
    <Field data-invalid={error ? true : undefined} className="gap-1.5">
      {label && (
        <FieldLabel htmlFor={id}>
          {label}
          {required && (
            <span aria-hidden="true" className="text-muted-foreground">
              *
            </span>
          )}
        </FieldLabel>
      )}
      {children}
      {description && !error && (
        <FieldDescription className="text-caption">{description}</FieldDescription>
      )}
      <FieldError className="text-caption">{error}</FieldError>
    </Field>
  );
};
