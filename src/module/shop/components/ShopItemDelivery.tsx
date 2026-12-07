import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { ShopField } from './ShopField';

/** Stock (products) and delivery time or duration. */
export const ShopItemDelivery: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const isProduct = form.type === 'product';
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {isProduct && (
        <ShopField
          id="shop-item-stock"
          label={t('items.stock')}
          inputMode="numeric"
          value={form.stock}
          error={errorOf('stock')}
          onChange={value => set('stock', value)}
        />
      )}
      {isProduct && (
        <ShopField
          id="shop-item-min-stock"
          label={t('items.minStock')}
          hint={t('items.minStockHint')}
          inputMode="numeric"
          value={form.minStock}
          error={errorOf('stock')}
          onChange={value => set('minStock', value)}
        />
      )}
      {isProduct && (
        <label className="flex items-center justify-between gap-3 rounded-xl border border-border/50 px-3 py-2 text-body sm:col-span-2">
          <span>{t('items.stockByItem')}</span>
          <Switch
            checked={form.variantStockByItem}
            onCheckedChange={checked => set('variantStockByItem', checked === true)}
          />
        </label>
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
    </div>
  );
};
