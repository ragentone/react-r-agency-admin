import { DateTimeSelector, toISODateString } from '@ui/base';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopOfferForm } from '../hooks/use.shop.offer.form';
import { type IShopOfferAdmin, SHOP_DEPOSIT_TYPES, SHOP_PAYMENT_STATUSES } from '../offer.types';
import type { IShopRequestDetail } from '../request.types';
import { ShopField } from './ShopField';
import { ShopPriceField } from './ShopPriceField';
import { ShopSelect } from './ShopSelect';
import { ShopTextarea } from './ShopTextarea';

/** Fields of the offer drawer: prices per position, validity, deposit, texts. */
export const ShopOfferFields: React.FC<{
  request: IShopRequestDetail;
  form: IShopOfferForm;
  offer: IShopOfferAdmin | null;
  locked: boolean;
  set: <K extends keyof IShopOfferForm>(key: K, value: IShopOfferForm[K]) => void;
  onPayment: (status: string) => void;
}> = ({ request, form, offer, locked, set, onPayment }) => {
  const { t, i18n } = useTranslation('shop');
  const amount = (cents: number) =>
    (cents / 100).toLocaleString(i18n.language, { style: 'currency', currency: 'EUR' });
  return (
    <div className="flex flex-col gap-6">
      {locked && offer && (
        <p className="text-body font-bold">{t(`offer.status.${offer.status}`)}</p>
      )}
      {offer && offer.history.length > 0 && (
        <div className="grid gap-1 text-caption text-muted-foreground tabular-nums">
          <p className="font-bold">{t('offer.history.title')}</p>
          {offer.history.map(item => (
            <p key={item.revision}>
              {t('offer.history.item', { revision: item.revision, amount: amount(item.total) })}
            </p>
          ))}
        </div>
      )}
      {offer?.order && (
        <ShopSelect
          id="shop-order-payment"
          label={`${t('offer.order')} ${offer.order.number} · ${t('offer.payment.label')}`}
          value={offer.order.paymentStatus}
          options={SHOP_PAYMENT_STATUSES.map(value => ({
            value,
            label: t(`offer.payment.${value}`),
          }))}
          onChange={onPayment}
        />
      )}
      <div className="flex flex-col gap-3">
        {request.items.map((item, index) => (
          <div key={`${item.slug}-${index}`} className="grid gap-2 border-b border-border/50 pb-3">
            <p className="text-body font-bold break-words">
              {item.quantity} × {item.title}
              {item.packageName ? ` · ${item.packageName}` : ''}
            </p>
            <ShopPriceField
              id={`shop-offer-price-${index}`}
              label={t('offer.unitPrice')}
              value={form.prices[index] ?? ''}
              disabled={locked}
              hint={item.estimate === null ? t('offer.noEstimate') : undefined}
              onChange={value =>
                set(
                  'prices',
                  form.prices.map((price, position) => (position === index ? value : price))
                )
              }
            />
          </div>
        ))}
      </div>
      {offer && (
        <div className="grid gap-1 text-body tabular-nums">
          <p className="font-bold">
            {t('offer.totalLabel')}: {amount(offer.total)}
          </p>
          {offer.taxCents !== null && (
            <p className="text-caption text-muted-foreground">
              {t('sales.taxIncluded', { amount: amount(offer.taxCents) })}
            </p>
          )}
        </div>
      )}
      <Field className="gap-1.5">
        <FieldLabel htmlFor="shop-offer-valid">{t('offer.validUntil')}</FieldLabel>
        <DateTimeSelector
          id="shop-offer-valid"
          mode="date"
          title={t('offer.validUntil')}
          value={form.validUntil}
          disabled={locked}
          clearable
          onChange={date => set('validUntil', date ? toISODateString(date) : '')}
        />
      </Field>
      <ShopSelect
        id="shop-offer-deposit-type"
        label={t('offer.depositType.label')}
        value={form.depositType}
        options={SHOP_DEPOSIT_TYPES.map(value => ({
          value,
          label: t(`offer.depositType.${value}`),
        }))}
        onChange={value => set('depositType', value)}
      />
      {form.depositType !== 'none' && (
        <ShopField
          id="shop-offer-deposit"
          label={t(form.depositType === 'percent' ? 'offer.depositPercent' : 'offer.depositAmount')}
          value={form.depositValue}
          disabled={locked}
          onChange={value => set('depositValue', value)}
        />
      )}
      <ShopTextarea
        id="shop-offer-shipping"
        label={t('offer.shipping')}
        value={form.shipping}
        maxLength={300}
        onChange={value => set('shipping', value)}
      />
      <ShopTextarea
        id="shop-offer-message"
        label={t('offer.message')}
        value={form.message}
        maxLength={2000}
        onChange={value => set('message', value)}
      />
    </div>
  );
};
