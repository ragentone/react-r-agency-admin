import { cn } from '@ui/lib/utils';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { Link2 } from 'lucide-react';
import React, { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { isSafeUrl } from '../types';
import { CONTROL, type IFieldProps, LABEL } from './field.shared';

/** One line of plain text (with counter). */
export const TextField: React.FC<
  IFieldProps & {
    value: string;
    onChange: (value: string) => void;
    max: number;
    placeholder?: string;
  }
> = ({ label, hint, value, onChange, max, placeholder, disabled }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        <span>{label}</span>
        {value.length > max * 0.8 && (
          <span className="text-caption font-normal text-muted-foreground tabular-nums">
            {value.length} / {max}
          </span>
        )}
      </label>
      <Input
        id={id}
        value={value}
        maxLength={max}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn('h-11', CONTROL)}
      />
      {hint && <p className="mt-1 text-caption text-muted-foreground">{hint}</p>}
    </div>
  );
};

/** Several lines of plain text (line breaks are kept). */
export const TextAreaField: React.FC<
  IFieldProps & {
    value: string;
    onChange: (value: string) => void;
    max: number;
    rows?: number;
    placeholder?: string;
  }
> = ({ label, hint, value, onChange, max, rows = 3, placeholder, disabled }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        <span>{label}</span>
        {value.length > max * 0.8 && (
          <span className="text-caption font-normal text-muted-foreground tabular-nums">
            {value.length} / {max}
          </span>
        )}
      </label>
      <Textarea
        id={id}
        value={value}
        maxLength={max}
        rows={rows}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn('resize-y', CONTROL)}
      />
      {hint && <p className="mt-1 text-caption text-muted-foreground">{hint}</p>}
    </div>
  );
};

/** Link target: `/site/…`, `https://…`, `mailto:…`, `tel:…`. */
export const UrlField: React.FC<
  IFieldProps & { value: string; onChange: (value: string) => void }
> = ({ label, value, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const id = useId();
  const invalid = Boolean(value.trim()) && !isSafeUrl(value.trim());
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        <Link2
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id={id}
          value={value}
          maxLength={2000}
          onChange={e => onChange(e.target.value)}
          onBlur={() => onChange(value.trim())}
          placeholder={t('blocks.field.urlPlaceholder')}
          disabled={disabled}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={invalid}
          className={cn('h-11 pl-10', CONTROL)}
        />
      </div>
      <p
        className={cn('mt-1 text-caption', invalid ? 'text-destructive' : 'text-muted-foreground')}
      >
        {invalid ? t('blocks.field.urlInvalid') : t('blocks.field.urlHint')}
      </p>
    </div>
  );
};
