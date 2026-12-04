import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { ShopField } from './ShopField';
import { ShopTextarea } from './ShopTextarea';

export const ShopItemSeo: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <>
      <ShopField
        id="shop-item-slug"
        label={t('categories.slug')}
        hint={t('items.slugHint')}
        value={form.slug}
        maxLength={SHOP_ITEM_LIMITS.slug}
        autoCapitalize="none"
        autoCorrect="off"
        error={errorOf('slug')}
        onChange={value => set('slug', value.toLowerCase().replace(/\s+/g, '-'))}
      />
      <ShopField
        id="shop-item-seo-title"
        label={t('categories.seoTitle')}
        hint={t('items.seoHint')}
        value={form.seoTitle}
        maxLength={SHOP_ITEM_LIMITS.seoTitle}
        error={errorOf('seoTitle')}
        onChange={value => set('seoTitle', value)}
      />
      <ShopTextarea
        id="shop-item-seo-description"
        label={t('categories.seoDescription')}
        value={form.seoDescription}
        maxLength={SHOP_ITEM_LIMITS.seoDescription}
        error={errorOf('seoDescription')}
        onChange={value => set('seoDescription', value)}
      />
    </>
  );
};
