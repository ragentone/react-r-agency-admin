import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import type { ItemForm } from '../hooks/use.item.form';
import { SHOP_CONDITIONS, type ShopCondition } from '../item.types';
import { ShopField } from './ShopField';
import { ShopNumberField } from './ShopNumberField';
import { ShopItemDimensions } from './ShopItemDimensions';
import { ShopSelect } from './ShopSelect';
import { ShopTextarea } from './ShopTextarea';

/** Product data: condition first, then barcode and weight, then the packed size. Products only. */
export const ShopItemSpecs: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <ShopSelect
          id="shop-item-condition"
          label={t('items.condition')}
          value={form.condition}
          options={SHOP_CONDITIONS.map(value => ({ value, label: t(`items.conditions.${value}`) }))}
          onChange={value => set('condition', value as ShopCondition)}
        />
      </div>
      {form.condition !== 'new' && (
        <div className="sm:col-span-2">
          <ShopTextarea
            id="shop-item-condition-note"
            label={t('items.conditionNote')}
            value={form.conditionNote}
            maxLength={SHOP_ITEM_LIMITS.conditionNote}
            error={errorOf('conditionNote')}
            onChange={value => set('conditionNote', value)}
          />
        </div>
      )}
      <ShopField
        id="shop-item-ean"
        label={t('items.ean')}
        hint={t('items.eanHint')}
        inputMode="numeric"
        maxLength={14}
        value={form.ean}
        error={errorOf('ean')}
        onChange={value => set('ean', value)}
      />
      <ShopNumberField
        id="shop-item-weight"
        label={t('items.weight')}
        unit="g"
        maxDigits={7}
        value={form.weight}
        error={errorOf('weight')}
        onChange={value => set('weight', value)}
      />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <p className="text-caption font-bold text-muted-foreground">{t('items.packedSize')}</p>
        <ShopItemDimensions editor={editor} />
      </div>
    </div>
  );
};
