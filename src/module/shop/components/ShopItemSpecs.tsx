import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { SHOP_CONDITIONS, type ShopCondition } from '../item.types';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';
import { ShopTextarea } from './ShopTextarea';

/** Condition and weight of physical products. */
export const ShopItemSpecs: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <>
      <ShopSelect
        id="shop-item-condition"
        label={t('items.condition')}
        value={form.condition}
        options={SHOP_CONDITIONS.map(value => ({ value, label: t(`items.conditions.${value}`) }))}
        onChange={value => set('condition', value as ShopCondition)}
      />
      {form.condition !== 'new' && (
        <ShopTextarea
          id="shop-item-condition-note"
          label={t('items.conditionNote')}
          value={form.conditionNote}
          maxLength={SHOP_ITEM_LIMITS.conditionNote}
          error={errorOf('conditionNote')}
          onChange={value => set('conditionNote', value)}
        />
      )}
      <ShopField
        id="shop-item-weight"
        label={t('items.weight')}
        inputMode="numeric"
        value={form.weight}
        error={errorOf('weight')}
        onChange={value => set('weight', value)}
      />
    </>
  );
};
