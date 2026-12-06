import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';

import { PriceInput } from './PriceInput';

interface IShopPriceFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string | null;
  placeholder?: string;
  disabled?: boolean;
}

/** Price in euros with label, hint or error – same look as the other shop fields. */
export const ShopPriceField: React.FC<IShopPriceFieldProps> = ({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  placeholder,
  disabled,
}) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <PriceInput
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      invalid={Boolean(error)}
      className="h-12 rounded-xl border-border/50 text-base"
    />
    {error ? <FieldError>{error}</FieldError> : hint && <FieldDescription>{hint}</FieldDescription>}
  </Field>
);
