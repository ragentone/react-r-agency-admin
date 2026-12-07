import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { ShopNumberField } from './ShopNumberField';

/** Packed size in millimetres: length, width, height side by side. */
export const ShopItemDimensions: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const sides = [
    ['lengthMm', 'length'],
    ['widthMm', 'width'],
    ['heightMm', 'height'],
  ] as const;
  return (
    <div className="grid grid-cols-3 gap-3">
      {sides.map(([key, label]) => (
        <ShopNumberField
          key={key}
          id={`shop-item-${key}`}
          label={t(`items.${label}`)}
          unit="mm"
          maxDigits={6}
          value={form[key]}
          error={errorOf(key)}
          onChange={value => set(key, value)}
        />
      ))}
    </div>
  );
};
