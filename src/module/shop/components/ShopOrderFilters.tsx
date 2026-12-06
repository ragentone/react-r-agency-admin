import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopSelect } from './ShopSelect';

export interface IShopFilterField {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

/** Filter row above a table: one select per field, "Alle" keeps everything. */
export const ShopOrderFilters: React.FC<{
  fields: IShopFilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
}> = ({ fields, values, onChange }) => {
  const { t } = useTranslation('shop');
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {fields.map(field => (
        <ShopSelect
          key={field.key}
          id={`shop-order-filter-${field.key}`}
          label={field.label}
          value={values[field.key] ?? 'all'}
          options={[{ value: 'all', label: t('orders.filter.all') }, ...field.options]}
          onChange={value => onChange(field.key, value)}
        />
      ))}
    </div>
  );
};
