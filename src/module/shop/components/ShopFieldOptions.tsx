import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { newOption } from '../field.form';
import {
  type IShopFieldForm,
  type IShopOptionForm,
  SHOP_FIELD_LIMITS,
  SHOP_SURCHARGE_MODES,
  type ShopSurchargeMode,
} from '../field.types';
import { ShopField } from './ShopField';
import { ShopPriceField } from './ShopPriceField';
import { ShopSelect } from './ShopSelect';

/** Choices of a select field, or the surcharge of a yes/no field. */
export const ShopFieldOptions: React.FC<{
  field: IShopFieldForm;
  onChange: (options: IShopOptionForm[]) => void;
}> = ({ field, onChange }) => {
  const { t } = useTranslation('shop');
  const isSelect = field.type === 'select' || field.type === 'multiselect';
  const paid = field.usage === 'customer';
  if (!isSelect && !(field.type === 'boolean' && paid)) return null;
  const options = isSelect ? field.options : field.options.slice(0, 1);
  const change = (key: string, next: Partial<IShopOptionForm>) =>
    onChange(field.options.map(item => (item.key === key ? { ...item, ...next } : item)));

  return (
    <div className="space-y-3">
      {options.map((option, index) => (
        <div key={option.key} className="space-y-2 border-b border-border/50 pb-3">
          {isSelect && (
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <ShopField
                  id={`${option.key}-label`}
                  label={t('fields.option', { number: index + 1 })}
                  value={option.label}
                  maxLength={SHOP_FIELD_LIMITS.label}
                  onChange={label => change(option.key, { label })}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xl"
                className="shrink-0 rounded-full"
                disabled={options.length === 1}
                aria-label={t('fields.removeOption', { number: index + 1 })}
                onClick={() => onChange(field.options.filter(item => item.key !== option.key))}
              >
                <X className="size-5" />
              </Button>
            </div>
          )}
          {paid && (
            <div className="grid grid-cols-2 gap-2">
              <ShopPriceField
                id={`${option.key}-surcharge`}
                label={t('fields.surcharge')}
                placeholder="0,00"
                value={option.surcharge}
                onChange={surcharge => change(option.key, { surcharge })}
              />
              <ShopSelect
                id={`${option.key}-mode`}
                label={t('fields.surchargeMode')}
                value={option.surchargeMode}
                options={SHOP_SURCHARGE_MODES.map(mode => ({
                  value: mode,
                  label: t(`fields.modes.${mode}`),
                }))}
                onChange={mode => change(option.key, { surchargeMode: mode as ShopSurchargeMode })}
              />
            </div>
          )}
        </div>
      ))}
      {isSelect && options.length < SHOP_FIELD_LIMITS.options && (
        <Button
          type="button"
          variant="outline"
          size="xl"
          fullWidth
          onClick={() => onChange([...field.options, newOption()])}
        >
          <Plus className="size-4" />
          {t('fields.addOption')}
        </Button>
      )}
    </div>
  );
};
