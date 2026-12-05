import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_LIMITS } from '../block.types';
import type { IShopCategory } from '../category.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopBannerLink } from './ShopBannerLink';
import { ShopChoice } from './ShopChoice';
import { ShopField } from './ShopField';
import { ShopImageField } from './ShopImageField';
import { ShopTextarea } from './ShopTextarea';

/** Banner, image and contact. */
export const ShopBlockExtras: React.FC<{ form: BlockForm; categories: IShopCategory[] }> = ({
  form,
  categories,
}) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;

  if (values.type === 'contact') {
    return (
      <>
        <ShopField
          id="shop-block-email"
          type="email"
          label={t('home.email')}
          value={values.email}
          maxLength={200}
          error={form.errorOf('email')}
          onChange={value => set('email', value)}
        />
        <ShopField
          id="shop-block-phone"
          type="tel"
          label={t('home.phone')}
          value={values.phone}
          maxLength={40}
          error={form.errorOf('phone')}
          onChange={value => set('phone', value)}
        />
      </>
    );
  }

  return (
    <>
      <ShopImageField
        images={values.image ? [values.image] : []}
        max={1}
        upload={form.upload}
        aspect={values.type === 'banner' ? 16 / 9 : undefined}
        onChange={images => set('image', images[0] ?? null)}
      />
      {values.type === 'banner' && (
        <>
          <ShopChoice
            label={t('home.widthLabel')}
            value={values.width ?? 'full'}
            options={['full', 'contained'] as const}
            text={option => t(`home.width.${option}`)}
            onChange={value => set('width', value)}
          />
          <ShopChoice
            label={t('home.heightLabel')}
            value={values.height ?? 'low'}
            options={['low', 'medium', 'high'] as const}
            text={option => t(`home.height.${option}`)}
            onChange={value => set('height', value)}
          />
          <ShopChoice
            label={t('home.focusXLabel')}
            value={values.focusX ?? 'center'}
            options={['left', 'center', 'right'] as const}
            text={option => t(`home.focus.${option}`)}
            onChange={value => set('focusX', value)}
          />
          <ShopChoice
            label={t('home.focusYLabel')}
            value={values.focusY ?? 'center'}
            options={['top', 'center', 'bottom'] as const}
            text={option => t(`home.focus.${option}`)}
            onChange={value => set('focusY', value)}
          />
          <ShopTextarea
            id="shop-block-text"
            label={t('home.text')}
            value={values.text}
            maxLength={SHOP_BLOCK_LIMITS.text}
            error={form.errorOf('text')}
            onChange={value => set('text', value)}
          />
          <ShopField
            id="shop-block-button"
            label={t('home.buttonLabel')}
            value={values.buttonLabel}
            maxLength={SHOP_BLOCK_LIMITS.button}
            error={form.errorOf('buttonLabel')}
            onChange={value => set('buttonLabel', value)}
          />
          <ShopBannerLink form={form} categories={categories} />
        </>
      )}
    </>
  );
};
