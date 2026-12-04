import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopFieldForm } from '../field.types';
import { ShopField } from './ShopField';

/** Smallest/largest number, or the most characters of a text. */
export const ShopFieldLimits: React.FC<{
  field: IShopFieldForm;
  onChange: (change: Partial<IShopFieldForm>) => void;
}> = ({ field, onChange }) => {
  const { t } = useTranslation('shop');
  const isText = field.type === 'text' || field.type === 'textarea';
  if (!isText && field.type !== 'number') return null;
  return (
    <div className="grid grid-cols-2 gap-2">
      {!isText && (
        <ShopField
          id={`${field.key}-min`}
          label={t('fields.min')}
          inputMode="numeric"
          value={field.min}
          onChange={min => onChange({ min })}
        />
      )}
      <ShopField
        id={`${field.key}-max`}
        label={t(isText ? 'fields.maxLength' : 'fields.max')}
        inputMode="numeric"
        value={field.max}
        onChange={max => onChange({ max })}
      />
    </div>
  );
};
