import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminSearchSelect } from '../../admin/ui/AdminSearchSelect';

/** Labeled choice with search (max. 320 px list). Option values must not be empty. Without `label` it needs `aria-label`. */
export const ShopSelect: React.FC<{
  id: string;
  label?: string;
  'aria-label'?: string;
  value: string;
  options: { value: string; label: string }[];
  error?: string | null;
  onChange: (value: string) => void;
}> = ({ id, label, value, options, error, onChange, ...props }) => {
  const { t } = useTranslation('shop');
  return (
    <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
      {label && <FieldLabel htmlFor={id}>{label}</FieldLabel>}
      <AdminSearchSelect
        id={id}
        value={value}
        options={options}
        onChange={onChange}
        title={label ?? props['aria-label'] ?? ''}
        placeholder={t('select.pick')}
        searchPlaceholder={t('select.search')}
        emptyText={t('select.empty')}
        invalid={Boolean(error)}
        aria-label={props['aria-label']}
      />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
