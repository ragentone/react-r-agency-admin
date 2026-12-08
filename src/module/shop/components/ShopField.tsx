import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React from 'react';

interface IShopFieldProps extends Omit<React.ComponentProps<typeof Input>, 'onChange'> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  onChange: (value: string) => void;
  /** Button inside the field on the right, e.g. the text block picker. */
  action?: React.ReactNode;
}

/** Label above, hint or error below. 16 px text on phones (no iOS zoom). */
export const ShopField: React.FC<IShopFieldProps> = ({
  id,
  label,
  hint,
  error,
  onChange,
  action,
  ...input
}) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <div className="relative">
      <Input
        size="xl"
        {...input}
        id={id}
        onChange={event => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={`h-12 rounded-xl border-border/50 text-base${action ? ' pr-12' : ''}`}
      />
      {action && <div className="absolute inset-y-0 right-2 flex items-center">{action}</div>}
    </div>
    {error ? <FieldError>{error}</FieldError> : hint && <FieldDescription>{hint}</FieldDescription>}
  </Field>
);
