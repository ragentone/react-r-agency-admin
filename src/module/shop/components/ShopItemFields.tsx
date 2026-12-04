import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_FIELD_LIMITS } from '../field.types';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { ShopCheckRow } from './ShopCheckRow';
import { ShopFieldValue } from './ShopFieldValue';

/** Card "custom fields": pick sets, fill in what is not asked from the customer. */
export const ShopItemFields: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const chosen = form.fieldSetIds.flatMap(id => meta.fieldSets.filter(item => item.id === id));
  const own = chosen.flatMap(item => item.fields).filter(field => field.usage !== 'customer');
  const asked = chosen.flatMap(item => item.fields).filter(field => field.usage === 'customer');
  const full = form.fieldSetIds.length >= SHOP_FIELD_LIMITS.itemSets;
  const error = errorOf('fieldValues');

  return (
    <div className="space-y-4" data-invalid={error ? true : undefined}>
      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
      {meta.fieldSets.length === 0 && (
        <p className="text-caption text-muted-foreground">{t('fields.noSets')}</p>
      )}
      <div>
        {meta.fieldSets.map(item => {
          const checked = form.fieldSetIds.includes(item.id);
          return (
            <ShopCheckRow
              key={item.id}
              label={item.name}
              checked={checked}
              onChange={on => {
                if (on && full) return;
                set(
                  'fieldSetIds',
                  on
                    ? [...form.fieldSetIds, item.id]
                    : form.fieldSetIds.filter(id => id !== item.id)
                );
              }}
            />
          );
        })}
      </div>
      {own.map(field => (
        <ShopFieldValue
          key={field.id}
          field={field}
          value={form.fieldValues[field.id!] ?? ''}
          onChange={value => set('fieldValues', { ...form.fieldValues, [field.id!]: value })}
        />
      ))}
      {asked.length > 0 && (
        <p className="text-caption text-muted-foreground">
          {t('fields.asked', { names: asked.map(field => field.label).join(', ') })}
        </p>
      )}
    </div>
  );
};
