import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_LIMITS } from '../block.types';
import type { BlockForm } from '../hooks/use.block.form';
import { ShopField } from './ShopField';
import { ShopImageField } from './ShopImageField';
import { ShopTextarea } from './ShopTextarea';

/** Banner, image and contact. */
export const ShopBlockExtras: React.FC<{ form: BlockForm }> = ({ form }) => {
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
        onChange={images => set('image', images[0] ?? null)}
      />
      {values.type === 'banner' && (
        <>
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
        </>
      )}
    </>
  );
};
