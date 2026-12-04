import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_CATEGORY_LIMITS } from '../const';
import type { CategoryForm } from '../hooks/use.category.form';
import { ShopField } from './ShopField';

/** Address and search engine texts; all optional. */
export const ShopCategorySeoFields: React.FC<{ form: CategoryForm }> = ({ form }) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <section className="space-y-4 border-t border-border/50 pt-4">
      <h3 className="text-title font-extrabold">{t('categories.seo')}</h3>
      <ShopField
        id="shop-category-slug"
        label={t('categories.slug')}
        hint={t('categories.slugHint')}
        value={values.slug}
        maxLength={SHOP_CATEGORY_LIMITS.slug}
        autoCapitalize="none"
        autoCorrect="off"
        error={form.errorOf('slug')}
        onChange={value => set('slug', value.toLowerCase().replace(/\s+/g, '-'))}
      />
      <ShopField
        id="shop-category-seo-title"
        label={t('categories.seoTitle')}
        hint={t('categories.seoHint')}
        value={values.seoTitle}
        maxLength={SHOP_CATEGORY_LIMITS.seoTitle}
        error={form.errorOf('seoTitle')}
        onChange={value => set('seoTitle', value)}
      />
      <Field className="gap-1.5">
        <FieldLabel htmlFor="shop-category-seo-description">
          {t('categories.seoDescription')}
        </FieldLabel>
        <Textarea
          id="shop-category-seo-description"
          value={values.seoDescription}
          maxLength={SHOP_CATEGORY_LIMITS.seoDescription}
          onChange={event => set('seoDescription', event.target.value)}
          className="min-h-24 rounded-xl border-border/50 text-base"
        />
      </Field>
    </section>
  );
};
