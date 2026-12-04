import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { flattenCategories } from '../category.tree';
import type { IShopCategory } from '../category.types';
import type { ReferenceForm } from '../hooks/use.reference.form';
import { SHOP_REFERENCE_LIMITS } from '../reference.types';
import { ShopCategorySelect } from './ShopCategorySelect';
import { ShopField } from './ShopField';
import { ShopReferenceMedia } from './ShopReferenceMedia';
import { ShopReferencePublish } from './ShopReferencePublish';

export const ShopReferenceForm: React.FC<{
  form: ReferenceForm;
  categories: IShopCategory[];
}> = ({ form, categories }) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <div className="space-y-4 p-3 sm:p-4">
      <AdminPanel title={t('items.cards.basic')} className="overflow-visible">
        <div className="space-y-4">
          <ShopField
            id="shop-reference-title"
            label={t('references.name')}
            value={values.title}
            maxLength={SHOP_REFERENCE_LIMITS.title}
            error={form.errorOf('title')}
            onChange={value => set('title', value)}
          />
          <ShopCategorySelect
            id="shop-reference-category"
            label={t('references.category')}
            noneLabel={t('references.noCategory')}
            options={flattenCategories(categories)}
            value={values.categoryId}
            error={form.errorOf('categoryId')}
            onChange={value => set('categoryId', value)}
          />
          <Field className="gap-1.5">
            <FieldLabel htmlFor="shop-reference-description">
              {t('categories.description')}
            </FieldLabel>
            <LazyHtmlEditor
              id="shop-reference-description"
              value={values.description}
              onChange={html => set('description', html)}
              headingLevels={[2, 3, 4]}
              features={{ preset: 'basic', emoji: false }}
              minHeight={180}
              stickyToolbar
              className="rounded-xl"
            />
          </Field>
        </div>
      </AdminPanel>
      <ShopReferenceMedia form={form} />
      <ShopReferencePublish form={form} />
    </div>
  );
};
