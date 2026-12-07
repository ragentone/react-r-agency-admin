import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { ShopNumberField } from './ShopNumberField';

/** Stock of a product: stock by item (variants), stock and minimum stock. */
export const ShopItemStock: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <label className="flex items-center justify-between gap-3 text-body sm:col-span-2">
        <span>{t('items.stockByItem')}</span>
        <Switch
          checked={form.variantStockByItem}
          onCheckedChange={checked => set('variantStockByItem', checked === true)}
        />
      </label>
      <ShopNumberField
        id="shop-item-stock"
        label={t('items.stock')}
        value={form.stock}
        error={errorOf('stock')}
        onChange={value => set('stock', value)}
      />
      <ShopNumberField
        id="shop-item-min-stock"
        label={t('items.minStock')}
        hint={t('items.minStockHint')}
        value={form.minStock}
        error={errorOf('stock')}
        onChange={value => set('minStock', value)}
      />
    </div>
  );
};
