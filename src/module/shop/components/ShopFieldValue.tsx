import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IShopField, SHOP_FIELD_LIMITS } from '../field.types';
import { ShopCheckRow } from './ShopCheckRow';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';
import { ShopTextarea } from './ShopTextarea';

/** Input for an internal or display value of an article. */
export const ShopFieldValue: React.FC<{
  field: IShopField;
  value: string;
  onChange: (value: string) => void;
}> = ({ field, value, onChange }) => {
  const { t } = useTranslation('shop');
  const id = `shop-value-${field.id}`;
  const label = `${field.label} (${t(`fields.usages.${field.usage}`)})`;
  const choices = field.options.map(option => ({ value: option.id!, label: option.label }));

  if (field.type === 'multiselect') {
    const chosen = value ? value.split('\n') : [];
    return (
      <fieldset>
        <legend className="text-body font-bold">{label}</legend>
        {choices.map(choice => (
          <ShopCheckRow
            key={choice.value}
            label={choice.label}
            checked={chosen.includes(choice.value)}
            onChange={on =>
              onChange(
                (on ? [...chosen, choice.value] : chosen.filter(v => v !== choice.value)).join('\n')
              )
            }
          />
        ))}
      </fieldset>
    );
  }
  if (field.type === 'select' || field.type === 'boolean') {
    const options =
      field.type === 'boolean'
        ? [
            { value: '1', label: t('fields.yes') },
            { value: '0', label: t('fields.no') },
          ]
        : choices;
    return (
      <ShopSelect
        id={id}
        label={label}
        value={value || 'none'}
        options={[{ value: 'none', label: t('fields.unset') }, ...options]}
        onChange={next => onChange(next === 'none' ? '' : next)}
      />
    );
  }
  if (field.type === 'textarea') {
    return (
      <ShopTextarea
        id={id}
        label={label}
        value={value}
        maxLength={field.max ?? SHOP_FIELD_LIMITS.text}
        hint={field.help}
        onChange={onChange}
      />
    );
  }
  return (
    <ShopField
      id={id}
      label={label}
      type={field.type === 'date' ? 'date' : 'text'}
      inputMode={field.type === 'number' ? 'decimal' : undefined}
      maxLength={field.type === 'text' ? (field.max ?? SHOP_FIELD_LIMITS.text) : undefined}
      hint={field.help}
      value={value}
      onChange={onChange}
    />
  );
};
