import React from 'react';
import { useTranslation } from 'react-i18next';

import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';

import type { ItemForm } from '../hooks/use.item.form';
import { ShopField } from './ShopField';
import { ShopNumberField } from './ShopNumberField';
import { ShopSelect } from './ShopSelect';

const UNITS = ['g', 'kg', 'ml', 'l', 'm'];

/** Products: manufacturer and safety data (EU product safety), warranty and net content for the base price. */
export const ShopItemLegal: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  return (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <ShopField
        id="shop-item-manufacturer"
        label={t('items.manufacturerName')}
        maxLength={120}
        value={form.manufacturerName}
        error={errorOf('manufacturerName')}
        onChange={value => set('manufacturerName', value)}
      />
      <ShopField
        id="shop-item-manufacturer-address"
        label={t('items.manufacturerAddress')}
        hint={t('items.manufacturerHint')}
        maxLength={255}
        value={form.manufacturerAddress}
        error={errorOf('manufacturerAddress')}
        onChange={value => set('manufacturerAddress', value)}
      />
      <Field className="gap-1.5 sm:col-span-2">
        <FieldLabel htmlFor="shop-item-safety">{t('items.safetyNotice')}</FieldLabel>
        <LazyHtmlEditor
          id="shop-item-safety"
          value={form.safetyNotice}
          onChange={html => set('safetyNotice', html)}
          headingLevels={[3, 4]}
          features={{ preset: 'basic', emoji: false }}
          minHeight={160}
          stickyToolbar
          className="rounded-xl"
        />
      </Field>
      <ShopNumberField
        id="shop-item-warranty"
        label={t('items.warranty')}
        unit={t('items.months')}
        maxDigits={3}
        value={form.warrantyMonths}
        error={errorOf('warrantyMonths')}
        onChange={value => set('warrantyMonths', value)}
      />
      <ShopNumberField
        id="shop-item-content"
        label={t('items.contentAmount')}
        hint={t('items.contentHint')}
        maxDigits={7}
        value={form.contentAmount}
        error={errorOf('contentAmount')}
        onChange={value => set('contentAmount', value)}
      />
      <div className="sm:col-span-2">
        <ShopSelect
          id="shop-item-content-unit"
          label={t('items.contentUnit')}
          value={form.contentUnit}
          options={UNITS.map(unit => ({ value: unit, label: unit }))}
          error={errorOf('contentUnit')}
          onChange={value => set('contentUnit', value)}
        />
      </div>
    </div>
  );
};
