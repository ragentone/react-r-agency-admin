import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Field, FieldDescription, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { parentOptions } from '../category.tree';
import type { IShopCategory, ShopListView } from '../category.types';
import { SHOP_CATEGORY_LIMITS } from '../const';
import type { CategoryForm } from '../hooks/use.category.form';
import { AdminSearchSelect } from '../../admin/ui/AdminSearchSelect';
import { ShopCategorySelect } from './ShopCategorySelect';
import { ShopField } from './ShopField';
import { ShopImageField } from './ShopImageField';

export const ShopCategoryFields: React.FC<{
  form: CategoryForm;
  categories: IShopCategory[];
  id: string | null;
}> = ({ form, categories, id }) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  const views: ShopListView[] = ['grid4', 'grid3', 'list'];
  return (
    <>
      <ShopField
        id="shop-category-name"
        label={t('categories.name')}
        value={values.name}
        maxLength={SHOP_CATEGORY_LIMITS.name}
        error={form.errorOf('name')}
        onChange={value => set('name', value)}
      />
      <ShopCategorySelect
        id="shop-category-parent"
        label={t('categories.parent')}
        noneLabel={t('categories.noParent')}
        options={parentOptions(categories, id)}
        value={values.parentId}
        error={form.errorOf('parentId')}
        onChange={value => set('parentId', value)}
      />
      <Field className="gap-1.5">
        <FieldLabel htmlFor="shop-category-view">{t('categoryView.label')}</FieldLabel>
        <AdminSearchSelect
          id="shop-category-view"
          value={values.listView}
          options={views.map(view => ({ value: view, label: t(`categoryView.${view}`) }))}
          onChange={value => set('listView', value as ShopListView)}
          title={t('categoryView.label')}
          placeholder={t('categoryView.label')}
          searchPlaceholder={t('select.search')}
          emptyText={t('select.empty')}
        />
        <FieldDescription>{t('categoryView.hint')}</FieldDescription>
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="shop-category-description">{t('categories.description')}</FieldLabel>
        <LazyHtmlEditor
          id="shop-category-description"
          value={values.description}
          onChange={html => set('description', html)}
          headingLevels={[2, 3, 4]}
          features={{ preset: 'basic', emoji: false }}
          minHeight={180}
          stickyToolbar
          className="rounded-xl"
        />
      </Field>
      <section className="space-y-2">
        <h3 className="text-body font-bold">{t('images.category')}</h3>
        <ShopImageField
          images={values.images}
          max={1}
          upload={form.upload}
          library
          libraryRef="category"
          onChange={images => set('images', images)}
        />
      </section>
      <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
        <span>
          <span className="block text-body font-bold">{t('categories.active')}</span>
          <span className="block text-caption text-muted-foreground">
            {t('categories.activeHint')}
          </span>
        </span>
        <Switch checked={values.active} onCheckedChange={value => set('active', value)} />
      </label>
    </>
  );
};
