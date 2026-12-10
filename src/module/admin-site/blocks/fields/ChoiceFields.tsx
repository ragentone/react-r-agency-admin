import { cn } from '@ui/lib/utils';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useId } from 'react';

import { type IFieldProps, LABEL } from './field.shared';

/** Few options as segmented buttons (wraps on small screens). */
export const ChoiceField = <T extends string>({
  label,
  value,
  options,
  onChange,
  text,
  disabled,
}: IFieldProps & {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  text: (value: T) => string;
}) => (
  <div>
    <p className={LABEL}>{label}</p>
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map(option => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          disabled={disabled}
          onClick={() => onChange(option)}
          className={cn(
            'h-9 rounded-full px-3.5 text-caption font-semibold transition-colors disabled:opacity-50',
            value === option
              ? 'bg-foreground text-background'
              : 'border border-border/50 text-muted-foreground hover:text-foreground'
          )}
        >
          {text(option)}
        </button>
      ))}
    </div>
  </div>
);

export const ToggleField: React.FC<
  IFieldProps & { value: boolean; onChange: (value: boolean) => void }
> = ({ label, hint, value, onChange, disabled }) => {
  const id = useId();
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-4 py-1">
      <span className="min-w-0 flex-1">
        <span className="block text-body font-semibold text-foreground">{label}</span>
        {hint && <span className="block text-caption text-muted-foreground">{hint}</span>}
      </span>
      <Switch id={id} checked={value} onCheckedChange={onChange} disabled={disabled} />
    </label>
  );
};
