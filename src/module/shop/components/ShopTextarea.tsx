import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React from 'react';

export const ShopTextarea: React.FC<{
  id: string;
  label: string;
  value: string;
  maxLength: number;
  hint?: string;
  error?: string | null;
  onChange: (value: string) => void;
}> = ({ id, label, value, maxLength, hint, error, onChange }) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Textarea
      id={id}
      value={value}
      maxLength={maxLength}
      aria-invalid={Boolean(error)}
      onChange={event => onChange(event.target.value)}
      className="min-h-24 rounded-xl border-border/50 text-base"
    />
    {error ? <FieldError>{error}</FieldError> : hint && <FieldDescription>{hint}</FieldDescription>}
  </Field>
);
