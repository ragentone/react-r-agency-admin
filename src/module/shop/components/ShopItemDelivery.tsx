import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { ShopDeliveryTime } from './ShopDeliveryTime';
import { ShopField } from './ShopField';

/** Processing time (products, as a range or a fixed date) or duration (services). */
export const ShopItemDelivery: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  if (form.type === 'product') {
    return (
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <ShopDeliveryTime
          value={form.deliveryTime}
          error={errorOf('deliveryTime')}
          onChange={value => set('deliveryTime', value)}
        />
      </div>
    );
  }
  return (
    <ShopField
      id="shop-item-delivery"
      label={t('items.duration')}
      hint={t('items.deliveryHint')}
      value={form.deliveryTime}
      maxLength={SHOP_ITEM_LIMITS.deliveryTime}
      error={errorOf('deliveryTime')}
      onChange={value => set('deliveryTime', value)}
    />
  );
};
