import { DateTimeSelector } from '@ui/base';
import { cn } from '@ui/lib/utils';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useId, useState } from 'react';

import { CONTROL, type IFieldProps, LABEL } from './field.shared';

/** Whole number with unit (e.g. px) – clamped to min / max when leaving the field. */
export const NumberField: React.FC<
  IFieldProps & {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    /** Decimal places (e.g. 6 for coordinates). */
    decimals?: number;
  }
> = ({ label, hint, value, onChange, min, max, step = 10, unit, decimals = 0, disabled }) => {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const commit = (raw: string) => {
    const factor = 10 ** decimals;
    const number = Math.round(Number(raw.replace(',', '.')) * factor) / factor;
    onChange(Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : value);
    setDraft(null);
  };
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          type={decimals ? 'text' : 'number'}
          inputMode={decimals ? 'decimal' : 'numeric'}
          min={min}
          max={max}
          step={step}
          value={draft ?? String(value)}
          onChange={e => setDraft(e.target.value)}
          onBlur={e => commit(e.target.value)}
          disabled={disabled}
          className={cn('h-11 tabular-nums', unit && 'pr-10', CONTROL)}
        />
        {unit && (
          <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-caption text-muted-foreground">
            {unit}
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-caption text-muted-foreground">{hint}</p>}
    </div>
  );
};

/** Date + time in the visitor's time zone, stored as ISO string (UTC). */
export const DateTimeField: React.FC<
  IFieldProps & { value: string; onChange: (value: string) => void }
> = ({ label, hint, value, onChange, disabled }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <DateTimeSelector
        id={id}
        mode="datetime"
        title={label}
        value={value || null}
        disabled={disabled}
        clearable
        onChange={date => onChange(date ? date.toISOString() : '')}
      />
      {hint && <p className="mt-1 text-caption text-muted-foreground">{hint}</p>}
    </div>
  );
};
