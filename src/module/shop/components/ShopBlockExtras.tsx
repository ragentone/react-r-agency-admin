import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_LIMITS } from '../block.types';
import type { IShopCategory } from '../category.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopBannerLink } from './ShopBannerLink';
import { ShopSelect } from './ShopSelect';
import { ShopField } from './ShopField';
import { ShopImageField } from './ShopImageField';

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
          <ShopSelect
            id="shop-block-width"
            label={t('home.widthLabel')}
            value={values.width ?? 'full'}
            options={[
              { value: 'full', label: t('home.width.full') },
              { value: 'contained', label: t('home.width.contained') },
            ]}
            onChange={value => set('width', value as 'full' | 'contained')}
          />
          <ShopSelect
            id="shop-block-height"
            label={t('home.heightLabel')}
            value={values.height ?? 'low'}
            options={[
              { value: 'low', label: t('home.height.low') },
              { value: 'medium', label: t('home.height.medium') },
              { value: 'high', label: t('home.height.high') },
            ]}
            onChange={value => set('height', value as 'low' | 'medium' | 'high')}
          />
          <ShopSelect
            id="shop-block-focusX"
            label={t('home.focusXLabel')}
            value={values.focusX ?? 'center'}
            options={[
              { value: 'left', label: t('home.focus.left') },
              { value: 'center', label: t('home.focus.center') },
              { value: 'right', label: t('home.focus.right') },
            ]}
            onChange={value => set('focusX', value as 'left' | 'center' | 'right')}
          />
          <ShopSelect
            id="shop-block-focusY"
            label={t('home.focusYLabel')}
            value={values.focusY ?? 'center'}
            options={[
              { value: 'top', label: t('home.focus.top') },
              { value: 'center', label: t('home.focus.center') },
              { value: 'bottom', label: t('home.focus.bottom') },
            ]}
            onChange={value => set('focusY', value as 'top' | 'center' | 'bottom')}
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
