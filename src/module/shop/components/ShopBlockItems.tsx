import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_COUNTS, SHOP_BLOCK_LIMITS, SHOP_ITEM_SOURCES } from '../block.types';
import { flattenCategories } from '../category.tree';
import type { IShopCategory } from '../category.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopCategorySelect } from './ShopCategorySelect';
import { ShopChoice } from './ShopChoice';
import { ShopItemPicker } from './ShopItemPicker';
import { ShopSwitchRow } from './ShopSwitchRow';

export const ShopBlockItems: React.FC<{ form: BlockForm; categories: IShopCategory[] }> = ({
  form,
  categories,
}) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <>
      <ShopChoice
        label={t('home.source')}
        value={values.source}
        options={SHOP_ITEM_SOURCES}
        text={option => t(`home.sources.${option}`)}
        onChange={value => set('source', value)}
      />
      {values.source === 'category' && (
        <ShopCategorySelect
          id="shop-block-category"
          label={t('references.category')}
          noneLabel={t('references.noCategory')}
          options={flattenCategories(categories)}
          value={values.categoryId}
          error={form.errorOf('categoryId')}
          onChange={value => set('categoryId', value)}
        />
      )}
      {values.source === 'selected' && (
        <ShopItemPicker
          chosen={values.items}
          max={SHOP_BLOCK_LIMITS.items}
          onChange={items => {
            set('items', items);
            set(
              'itemIds',
              items.map(item => item.id)
            );
          }}
        />
      )}
      <ShopChoice
        label={t('home.count')}
        value={values.count}
        options={SHOP_BLOCK_COUNTS}
        text={option => option}
        onChange={value => set('count', value)}
      />
      <ShopChoice
        label={t('home.columns')}
        value={values.columns}
        options={[2, 1] as const}
        text={option => option}
        onChange={value => set('columns', value)}
      />
      <ShopSwitchRow
        label={t('home.showPrice')}
        checked={values.showPrice}
        onChange={value => set('showPrice', value)}
      />
    </>
  );
};
