import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { parentOptions } from '../category.tree';
import type { IShopCategory } from '../category.types';

/* Radix Select does not allow an empty value. */
const ROOT = 'root';

export const ShopCategoryParent: React.FC<{
  categories: IShopCategory[];
  id: string | null;
  value: string | null;
  error: string | null;
  onChange: (value: string | null) => void;
}> = ({ categories, id, value, error, onChange }) => {
  const { t } = useTranslation('shop');
  return (
    <Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
      <FieldLabel htmlFor="shop-category-parent">{t('categories.parent')}</FieldLabel>
      <Select value={value ?? ROOT} onValueChange={next => onChange(next === ROOT ? null : next)}>
        <SelectTrigger
          id="shop-category-parent"
          className="h-12 rounded-xl border-border/50 text-base"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ROOT} className="min-h-11">
            {t('categories.noParent')}
          </SelectItem>
          {parentOptions(categories, id).map(({ category, depth }) => (
            <SelectItem key={category.id} value={category.id} className="min-h-11">
              {`${'– '.repeat(depth)}${category.name}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};
