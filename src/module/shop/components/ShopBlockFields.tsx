import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_COUNTS, SHOP_BLOCK_LIMITS } from '../block.types';
import type { IShopCategory } from '../category.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopBlockEntries } from './ShopBlockEntries';
import { ShopBlockExtras } from './ShopBlockExtras';
import { ShopBlockItems } from './ShopBlockItems';
import { ShopChoice } from './ShopChoice';
import { ShopField } from './ShopField';

/** The fields of the block's type. */
export const ShopBlockFields: React.FC<{ form: BlockForm; categories: IShopCategory[] }> = ({
  form,
  categories,
}) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <div className="space-y-4">
      <ShopField
        id="shop-block-title"
        label={t('home.heading')}
        value={values.title}
        maxLength={SHOP_BLOCK_LIMITS.title}
        error={form.errorOf('title')}
        onChange={value => set('title', value)}
      />
      {(values.type === 'text' || values.type === 'banner') && (
        <LazyHtmlEditor
          id="shop-block-html"
          value={values.html}
          onChange={html => set('html', html)}
          headingLevels={[2, 3, 4]}
          features={{ preset: 'basic', emoji: false }}
          minHeight={200}
          stickyToolbar
          className="rounded-xl"
        />
      )}
      {(values.type === 'banner' || values.type === 'image') && (
        <ShopBlockExtras form={form} categories={categories} />
      )}
      {values.type === 'contact' && <ShopBlockExtras form={form} categories={categories} />}
      {values.type === 'items' && <ShopBlockItems form={form} categories={categories} />}
      {values.type === 'references' && (
        <ShopChoice
          label={t('home.count')}
          value={values.count}
          options={SHOP_BLOCK_COUNTS}
          text={option => option}
          onChange={value => set('count', value)}
        />
      )}
      {(values.type === 'steps' || values.type === 'faq') && <ShopBlockEntries form={form} />}
      {(values.type === 'categories' || values.type === 'references') && (
        <p className="text-caption text-muted-foreground">{t(`home.auto.${values.type}`)}</p>
      )}
    </div>
  );
};
