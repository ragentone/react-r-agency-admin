import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminSearchSelect } from '../../admin/ui/AdminSearchSelect';
import type { IShopCategoryNode } from '../category.types';

/* Plain value for "no category" in the option list. */
const NONE = 'none';

/** Pick one category of the (indented) tree, or none. Searchable, list at most 320 px. */
export const ShopCategorySelect: React.FC<{
  id: string;
  label: string;
  noneLabel: string;
  hint?: string;
  options: IShopCategoryNode[];
  value: string | null;
  error: string | null;
  onChange: (value: string | null) => void;
}> = ({ id, label, noneLabel, hint, options, value, error, onChange }) => {
  const { t } = useTranslation('shop');
  const items = [
    { value: NONE, label: noneLabel },
    ...options.map(({ category, depth }) => ({
      value: category.id,
      label: `${'– '.repeat(depth)}${category.name}`,
    })),
  ];
  return (
    <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <AdminSearchSelect
        id={id}
        value={value ?? NONE}
        options={items}
        onChange={next => onChange(next === NONE ? null : next)}
        title={label}
        placeholder={noneLabel}
        searchPlaceholder={t('select.search')}
        emptyText={t('select.empty')}
        invalid={Boolean(error)}
      />
      {error ? (
        <FieldError>{error}</FieldError>
      ) : (
        hint && <FieldDescription>{hint}</FieldDescription>
      )}
    </Field>
  );
};
