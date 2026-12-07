import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface INumberInputProps {
  id: string;
  /** Plain digits, e.g. "1250". */
  value: string;
  onChange: (value: string) => void;
  /** Shown at the right, e.g. "g" or "mm". */
  unit?: string;
  maxDigits?: number;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}

/**
 * Whole numbers: digits only while typing, grouped ("1.250") when not focused. The stored value
 * stays plain digits, so the server and the parsers keep working unchanged.
 */
export const NumberInput: React.FC<INumberInputProps> = ({
  id,
  value,
  onChange,
  unit,
  maxDigits = 7,
  placeholder,
  disabled,
  invalid,
  className,
}) => {
  const { i18n } = useTranslation('shop');
  const [focused, setFocused] = useState(false);
  const shown = focused || !value ? value : Number(value).toLocaleString(i18n.language);

  return (
    <div className="relative">
      <Input
        size="xl"
        id={id}
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid}
        value={shown}
        onFocus={event => {
          setFocused(true);
          event.target.select();
        }}
        onBlur={() => setFocused(false)}
        onChange={event => onChange(event.target.value.replace(/\D/g, '').slice(0, maxDigits))}
        onKeyDown={event => {
          if (event.key === 'Enter') event.currentTarget.blur();
        }}
        className={`tabular-nums ${unit ? 'pr-12' : ''} ${className ?? ''}`}
      />
      {unit && (
        <span
          className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        >
          {unit}
        </span>
      )}
    </div>
  );
};
