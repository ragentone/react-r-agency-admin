import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';

import type { IShopCategoryNode } from '../category.types';

/* Radix Select does not allow an empty value. */
const NONE = 'none';

/** Pick one category of the (indented) tree, or none. */
export const ShopCategorySelect: React.FC<{
  id: string;
  label: string;
  noneLabel: string;
  hint?: string;
  options: IShopCategoryNode[];
  value: string | null;
  error: string | null;
  onChange: (value: string | null) => void;
}> = ({ id, label, noneLabel, hint, options, value, error, onChange }) => (
  <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Select value={value ?? NONE} onValueChange={next => onChange(next === NONE ? null : next)}>
      <SelectTrigger id={id} className="h-12 rounded-xl border-border/50 text-base">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={NONE} className="min-h-11">
          {noneLabel}
        </SelectItem>
        {options.map(({ category, depth }) => (
          <SelectItem key={category.id} value={category.id} className="min-h-11">
            {`${'– '.repeat(depth)}${category.name}`}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    {error ? <FieldError>{error}</FieldError> : hint && <FieldDescription>{hint}</FieldDescription>}
  </Field>
);
