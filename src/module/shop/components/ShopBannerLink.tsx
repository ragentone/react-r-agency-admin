import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_LIMITS } from '../block.types';
import { flattenCategories } from '../category.tree';
import type { IShopCategory } from '../category.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopCategorySelect } from './ShopCategorySelect';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';

type Target = 'category' | 'page' | 'url';

/** Shop pages a banner button can open (paths as the shop frontend has them). */
const PAGES = [
  'home',
  'references',
  'imprint',
  'privacy',
  'terms',
  'withdrawal',
  'shipping',
] as const;
type Page = (typeof PAGES)[number];

const CATEGORY = '/shop/c/';
const pagePath = (page: Page) =>
  page === 'home' ? '/shop' : page === 'references' ? '/shop/references' : `/shop/legal/${page}`;

/** Which kind of target a stored link is; an empty link starts as a category. */
const targetOf = (link: string): Target => {
  if (!link || link.startsWith(CATEGORY)) return 'category';
  return PAGES.some(page => pagePath(page) === link) ? 'page' : 'url';
};

/** Target of the banner button: a category, a shop page or a free link. Stored as one link. */
export const ShopBannerLink: React.FC<{ form: BlockForm; categories: IShopCategory[] }> = ({
  form,
  categories,
}) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  const [target, setTarget] = useState<Target>(() => targetOf(values.buttonLink));
  const slug = values.buttonLink.startsWith(CATEGORY)
    ? values.buttonLink.slice(CATEGORY.length)
    : '';
  const categoryId = categories.find(category => category.slug === slug)?.id ?? null;
  const page = PAGES.find(item => pagePath(item) === values.buttonLink) ?? 'home';

  const choose = (next: Target) => {
    setTarget(next);
    set('buttonLink', next === 'page' ? pagePath('home') : '');
  };

  return (
    <>
      <ShopSelect
        id="shop-block-target"
        label={t('home.target.label')}
        value={target}
        options={(['category', 'page', 'url'] as const).map(option => ({
          value: option,
          label: t(`home.target.${option}`),
        }))}
        onChange={value => choose(value as Target)}
      />
      {target === 'category' && (
        <ShopCategorySelect
          id="shop-block-category-link"
          label={t('home.target.category')}
          noneLabel={t('home.target.none')}
          options={flattenCategories(categories)}
          value={categoryId}
          error={form.errorOf('buttonLink')}
          onChange={id => {
            const picked = categories.find(category => category.id === id);
            set('buttonLink', picked ? `${CATEGORY}${picked.slug}` : '');
          }}
        />
      )}
      {target === 'page' && (
        <ShopSelect
          id="shop-block-page-link"
          label={t('home.target.page')}
          value={page}
          options={PAGES.map(item => ({ value: item, label: t(`home.target.pages.${item}`) }))}
          onChange={value => set('buttonLink', pagePath(value as Page))}
        />
      )}
      {target === 'url' && (
        <ShopField
          id="shop-block-link"
          label={t('home.buttonLink')}
          hint={t('home.linkHint')}
          value={values.buttonLink}
          maxLength={SHOP_BLOCK_LIMITS.link}
          autoCapitalize="none"
          autoCorrect="off"
          error={form.errorOf('buttonLink')}
          onChange={value => set('buttonLink', value)}
        />
      )}
    </>
  );
};
