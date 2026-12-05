import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { parseMoney } from '../item.form';
import { ShopOfferApi } from '../offer.api';
import { type IShopOfferAdmin,SHOP_DEPOSIT_TYPES, SHOP_PAYMENT_STATUSES } from '../offer.types';
import type { IShopRequestDetail } from '../request.types';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';
import { ShopTextarea } from './ShopTextarea';

interface IForm {
  validUntil: string;
  depositType: string;
  depositValue: string;
  shipping: string;
  message: string;
  /** One price per position, in the request's order (text, "12,50"). */
  prices: string[];
}

const money = (cents: number | null) =>
  cents === null ? '' : (cents / 100).toFixed(2).replace('.', ',');

const inDays = (days: number) => {
  const date = new Date(Date.now() + days * 86_400_000);
  return date.toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });
};

/** Offer for a request: prices, validity, deposit, texts. Locked once sent. */
export const ShopOfferDrawer: React.FC<{
  request: IShopRequestDetail;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ request, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [offer, setOffer] = useState<IShopOfferAdmin | null>(null);
  const [form, setForm] = useState<IForm | null>(null);
  const [busy, setBusy] = useState(false);

  /* Loads the offer, or starts a new one from the request positions. */
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void ShopOfferApi.get(request.id).then(result => {
      if (cancelled || !result.ok) return;
      const current = result.data ?? null;
      setOffer(current);
      setForm(
        current
          ? {
              validUntil: current.validUntil,
              depositType: current.depositType,
              depositValue:
                current.depositType === 'percent'
                  ? String(current.depositValue)
                  : current.depositType === 'amount'
                    ? money(current.depositValue)
                    : '',
              shipping: current.shipping,
              message: current.message,
              prices: current.lines.map(line => money(line.unitPrice)),
            }
          : {
              validUntil: inDays(30),
              depositType: 'none',
              depositValue: '',
              shipping: '',
              message: '',
              prices: request.items.map(item => money(item.estimate)),
            }
      );
    });
    return () => {
      cancelled = true;
    };
  }, [open, request]);

  const locked = Boolean(offer && offer.status !== 'draft');
  const set = <K extends keyof IForm>(key: K, value: IForm[K]) =>
    setForm(previous => (previous ? { ...previous, [key]: value } : previous));

  /* Saves the draft; with `andSend` the offer goes to the customer right after. */
  const save = async (andSend: boolean) => {
    if (!form) return;
    const prices = form.prices.map(text => parseMoney(text));
    const depositValue =
      form.depositType === 'percent'
        ? Number(form.depositValue.replace(',', '.'))
        : form.depositType === 'amount'
          ? parseMoney(form.depositValue)
          : 0;
    if (prices.some(price => price === null || price === undefined) || depositValue === undefined) {
      toast.error(t('offer.priceInvalid'));
      return;
    }
    setBusy(true);
    const values = {
      validUntil: form.validUntil,
      depositType: form.depositType,
      depositValue: depositValue ?? 0,
      shipping: form.shipping,
      message: form.message,
      prices,
    };
    let result = await ShopOfferApi.save(request.id, values);
    if (result.ok && andSend) result = await ShopOfferApi.send(request.id);
    setBusy(false);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    toast.success(t(andSend ? 'offer.sent' : 'offer.saved'));
    onChanged();
    onOpenChange(false);
  };

  const payment = async (status: string) => {
    if (!offer?.order) return;
    const result = await ShopOfferApi.payment(offer.order.id, status);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    setOffer({ ...offer, order: { ...offer.order, paymentStatus: status as never } });
    onChanged();
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={offer?.number ?? t('offer.title')}
      size="full"
      busy={busy}
      submitLabel={t('save')}
      submitDisabled={!form || locked}
      secondaryAction={
        form && !locked ? (
          <ConfirmPopoverButton
            type="button"
            variant="outline"
            size="xl"
            side="top"
            title={t('offer.sendTitle')}
            confirmLabel={t('offer.send')}
            onConfirm={() => void save(true)}
          >
            {t('offer.send')}
          </ConfirmPopoverButton>
        ) : undefined
      }
      onSubmit={() => void save(false)}
    >
      {!form && <p className="text-body text-muted-foreground">{t('offer.loading')}</p>}
      {form && (
        <div className="flex flex-col gap-6">
          {locked && offer && (
            <p className="text-body font-bold">{t(`offer.status.${offer.status}`)}</p>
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
              onChange={value => void payment(value)}
            />
          )}
          <div className="flex flex-col gap-3">
            {request.items.map((item, index) => (
              <div
                key={`${item.slug}-${index}`}
                className="grid gap-2 border-b border-border/50 pb-3"
              >
                <p className="text-body font-bold break-words">
                  {item.quantity} × {item.title}
                  {item.packageName ? ` · ${item.packageName}` : ''}
                </p>
                <ShopField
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
          <Field className="gap-1.5">
            <FieldLabel htmlFor="shop-offer-valid">{t('offer.validUntil')}</FieldLabel>
            <Input
              id="shop-offer-valid"
              type="date"
              value={form.validUntil}
              disabled={locked}
              onChange={event => set('validUntil', event.target.value)}
              className="h-12 rounded-xl border-border/50 text-base"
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
              label={t(
                form.depositType === 'percent' ? 'offer.depositPercent' : 'offer.depositAmount'
              )}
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
      )}
    </AppFormDrawer>
  );
};
