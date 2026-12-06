import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { normalizePrice, sanitizePrice, showPrice } from '../price.input';

/**
 * Price input with a mask: only digits and one separator while typing. Left: grouped with two
 * decimals and the euro sign. The stored value stays plain ("1234,50").
 */
export const PriceInput: React.FC<{
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}> = ({ id, value, onChange, onBlur, placeholder, disabled, invalid, className }) => {
  const { i18n } = useTranslation('shop');
  const [focused, setFocused] = useState(false);

  const commit = () => {
    setFocused(false);
    const next = normalizePrice(value);
    if (next !== value) onChange(next);
    onBlur?.();
  };

  return (
    <div className="relative">
      <Input
        size="xl"
        id={id}
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid}
        value={focused ? value : showPrice(value, i18n.language)}
        onFocus={event => {
          setFocused(true);
          event.target.select();
        }}
        onChange={event => onChange(sanitizePrice(event.target.value))}
        onBlur={commit}
        onKeyDown={event => {
          if (event.key === 'Enter') event.currentTarget.blur();
        }}
        className={`pr-12 tabular-nums ${className ?? ''}`}
      />
      <span
        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      >
        €
      </span>
    </div>
  );
};
