import { Button } from '@ui/shad-cn/components/button.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  type IShopFieldForm,
  SHOP_FIELD_LIMITS,
  SHOP_FIELD_TYPES,
  SHOP_FIELD_USAGES,
  type ShopFieldType,
  type ShopFieldUsage,
} from '../field.types';
import { ShopField } from './ShopField';
import { ShopFieldLimits } from './ShopFieldLimits';
import { ShopFieldOptions } from './ShopFieldOptions';
import { ShopSelect } from './ShopSelect';

/** One field of a set. The type of a saved field is fixed. */
export const ShopFieldEditor: React.FC<{
  field: IShopFieldForm;
  first: boolean;
  last: boolean;
  onChange: (change: Partial<IShopFieldForm>) => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}> = ({ field, first, last, onChange, onMove, onRemove }) => {
  const { t } = useTranslation('shop');
  const name = field.label || t('fields.untitled');
  const actions = [
    { label: 'fields.up', icon: ArrowUp, off: first, run: () => onMove(-1) },
    { label: 'fields.down', icon: ArrowDown, off: last, run: () => onMove(1) },
    { label: 'fields.removeField', icon: Trash2, off: false, run: onRemove },
  ];
  return (
    <div className="space-y-3">
      <div className="flex justify-end gap-1">
        {actions.map(({ label, icon: Icon, off, run }) => (
          <Button
            key={label}
            type="button"
            variant="ghost"
            size="icon-xl"
            className="rounded-full"
            disabled={off}
            aria-label={t(label, { name })}
            onClick={run}
          >
            <Icon className="size-5" />
          </Button>
        ))}
      </div>
      <ShopField
        id={`${field.key}-label`}
        label={t('fields.label')}
        value={field.label}
        maxLength={SHOP_FIELD_LIMITS.label}
        onChange={label => onChange({ label })}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {field.id ? (
          <p className="self-end pb-3 text-body">{t(`fields.types.${field.type}`)}</p>
        ) : (
          <ShopSelect
            id={`${field.key}-type`}
            label={t('fields.type')}
            value={field.type}
            options={SHOP_FIELD_TYPES.map(v => ({ value: v, label: t(`fields.types.${v}`) }))}
            onChange={type =>
              onChange({
                type: type as ShopFieldType,
                usage: type === 'file' ? 'customer' : field.usage,
              })
            }
          />
        )}
        {field.type !== 'file' && (
          <ShopSelect
            id={`${field.key}-usage`}
            label={t('fields.usage')}
            value={field.usage}
            options={SHOP_FIELD_USAGES.map(v => ({ value: v, label: t(`fields.usages.${v}`) }))}
            onChange={usage => onChange({ usage: usage as ShopFieldUsage })}
          />
        )}
      </div>
      {field.usage === 'customer' && (
        <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3">
          <span className="text-body">{t('fields.required')}</span>
          <Switch checked={field.required} onCheckedChange={required => onChange({ required })} />
        </label>
      )}
      <ShopField
        id={`${field.key}-help`}
        label={t('fields.help')}
        value={field.help}
        maxLength={SHOP_FIELD_LIMITS.help}
        onChange={help => onChange({ help })}
      />
      <ShopFieldLimits field={field} onChange={onChange} />
      <ShopFieldOptions field={field} onChange={options => onChange({ options })} />
    </div>
  );
};
