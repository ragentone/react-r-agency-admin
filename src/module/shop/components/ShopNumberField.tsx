import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';

import { NumberInput } from './NumberInput';

interface IShopNumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  hint?: string;
  error?: string | null;
  maxDigits?: number;
  placeholder?: string;
  disabled?: boolean;
}

/** Reusable whole-number field: label, masked input with unit, hint or error (same look as ShopField). */
export const ShopNumberField: React.FC<IShopNumberFieldProps> = ({
  id,
  label,
  value,
  onChange,
  unit,
  hint,
  error,
  maxDigits,
  placeholder,
  disabled,
}) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <NumberInput
      id={id}
      value={value}
      onChange={onChange}
      unit={unit}
      maxDigits={maxDigits}
      placeholder={placeholder}
      disabled={disabled}
      invalid={Boolean(error)}
      className="h-12 rounded-xl border-border/50 text-base"
    />
    {error ? <FieldError>{error}</FieldError> : hint && <FieldDescription>{hint}</FieldDescription>}
  </Field>
);
