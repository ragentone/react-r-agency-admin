import { DatePicker } from '@ui/components/DatePicker';
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IDeliveryDraft, type IDeliveryUnit, draftOf, valueOf } from '../delivery.value';
import { ShopNumberField } from './ShopNumberField';
import { ShopSelect } from './ShopSelect';

const UNITS: IDeliveryUnit[] = ['day', 'week', 'month'];

/** Local calendar day as YYYY-MM-DD (no UTC shift). */
const toIsoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Processing time of products: a range in days, weeks or months, or a fixed date. Stored as JSON. */
export const ShopDeliveryTime: React.FC<{
  value: string;
  error?: string | null;
  onChange: (value: string) => void;
}> = ({ value, error, onChange }) => {
  const { t } = useTranslation('shop');
  const [draft, setDraft] = useState<IDeliveryDraft>(() => draftOf(value));
  const update = (next: Partial<IDeliveryDraft>) => {
    const merged = { ...draft, ...next };
    setDraft(merged);
    onChange(valueOf(merged));
  };
  return (
    <>
      <div className="sm:col-span-2">
        <ShopSelect
          id="shop-item-delivery-mode"
          label={t('items.deliveryMode')}
          value={draft.mode}
          options={[
            { value: 'range', label: t('items.deliveryRange') },
            { value: 'date', label: t('items.deliveryFixed') },
          ]}
          onChange={mode => update({ mode: mode as IDeliveryDraft['mode'] })}
        />
      </div>
      {draft.mode === 'range' ? (
        <>
          <ShopNumberField
            id="shop-item-delivery-from"
            label={t('items.deliveryFrom')}
            hint={t('items.deliveryNowHint')}
            value={draft.from}
            maxDigits={3}
            onChange={from => update({ from })}
          />
          <ShopNumberField
            id="shop-item-delivery-to"
            label={t('items.deliveryTo')}
            value={draft.to}
            maxDigits={3}
            onChange={to => update({ to })}
          />
          <div className="sm:col-span-2">
            <ShopSelect
              id="shop-item-delivery-unit"
              label={t('items.deliveryUnitLabel')}
              value={draft.unit}
              options={UNITS.map(unit => ({ value: unit, label: t(`items.deliveryUnit.${unit}`) }))}
              onChange={unit => update({ unit: unit as IDeliveryUnit })}
            />
          </div>
        </>
      ) : (
        <div className="sm:col-span-2">
          <Field className="gap-1.5">
            <FieldLabel>{t('items.deliveryDate')}</FieldLabel>
            <DatePicker
              value={draft.date ? new Date(`${draft.date}T00:00:00`) : undefined}
              title={t('items.deliveryDate')}
              placeholder={t('items.deliveryDate')}
              minDate={new Date()}
              onChange={date => update({ date: date ? toIsoDay(date) : '' })}
            />
          </Field>
        </div>
      )}
      {error ? (
        <FieldError className="sm:col-span-2">{error}</FieldError>
      ) : (
        <FieldDescription className="sm:col-span-2">{t('items.processingHint')}</FieldDescription>
      )}
    </>
  );
};
