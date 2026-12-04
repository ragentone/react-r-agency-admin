import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';

/** Labeled select. Option values must not be empty. Without `label` it needs `aria-label`. */
export const ShopSelect: React.FC<{
  id: string;
  label?: string;
  'aria-label'?: string;
  value: string;
  options: { value: string; label: string }[];
  error?: string | null;
  onChange: (value: string) => void;
}> = ({ id, label, value, options, error, onChange, ...props }) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    {label && <FieldLabel htmlFor={id}>{label}</FieldLabel>}
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        aria-label={props['aria-label']}
        className="h-12 w-full rounded-xl border-border/50 text-base"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map(option => (
          <SelectItem key={option.value} value={option.value} className="min-h-11">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    {error && <FieldError>{error}</FieldError>}
  </Field>
);
