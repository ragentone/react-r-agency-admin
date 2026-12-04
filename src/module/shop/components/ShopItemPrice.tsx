import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_PRICE_MODES, type ShopPriceMode } from '../item.types';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';

export const ShopItemPrice: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const isProduct = form.type === 'product';
  const fromPackages = form.type === 'service' && form.packages.list.length > 0;
  const fallback = meta.taxRates.find(rate => rate.isDefault)?.name;

  return (
    <>
      {fromPackages && <p className="text-body text-muted-foreground">{t('packages.priceHint')}</p>}
      {!isProduct && !fromPackages && (
        <ShopSelect
          id="shop-item-price-mode"
          label={t('items.priceMode')}
          value={form.priceMode}
          options={SHOP_PRICE_MODES.map(value => ({ value, label: t(`items.modes.${value}`) }))}
          onChange={value => set('priceMode', value as ShopPriceMode)}
        />
      )}
      {!fromPackages && (isProduct || form.priceMode !== 'on_request') && (
        <ShopField
          id="shop-item-price"
          label={t('items.price')}
          inputMode="decimal"
          placeholder="0,00"
          value={form.price}
          error={errorOf('price')}
          onChange={value => set('price', value)}
        />
      )}
      {meta.taxMode === 'vat' && (
        <ShopSelect
          id="shop-item-tax"
          label={t('items.tax')}
          value={form.taxRateId ?? 'default'}
          options={[
            {
              value: 'default',
              label: fallback
                ? t('items.taxDefaultName', { name: fallback })
                : t('items.taxDefault'),
            },
            ...meta.taxRates.map(rate => ({ value: rate.id, label: rate.name })),
          ]}
          error={errorOf('taxRateId')}
          onChange={value => set('taxRateId', value === 'default' ? null : value)}
        />
      )}
    </>
  );
};
