import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_PRICE_MODES, type ShopPriceMode } from '../item.types';
import { ShopField } from './ShopField';
import { ShopItemProductFields } from './ShopItemProductFields';
import { ShopSelect } from './ShopSelect';

export const ShopItemPrice: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const isProduct = form.type === 'product';
  const fallback = meta.taxRates.find(rate => rate.isDefault)?.name;

  return (
    <>
      {!isProduct && (
        <ShopSelect
          id="shop-item-price-mode"
          label={t('items.priceMode')}
          value={form.priceMode}
          options={SHOP_PRICE_MODES.map(value => ({ value, label: t(`items.modes.${value}`) }))}
          onChange={value => set('priceMode', value as ShopPriceMode)}
        />
      )}
      {(isProduct || form.priceMode !== 'on_request') && (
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
      <ShopField
        id="shop-item-delivery"
        label={t(isProduct ? 'items.deliveryTime' : 'items.duration')}
        hint={t('items.deliveryHint')}
        value={form.deliveryTime}
        maxLength={SHOP_ITEM_LIMITS.deliveryTime}
        error={errorOf('deliveryTime')}
        onChange={value => set('deliveryTime', value)}
      />
      {isProduct && <ShopItemProductFields editor={editor} />}
    </>
  );
};
