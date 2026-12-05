import { useEffect, useState } from 'react';

import { ShopOfferApi } from '../offer.api';
import type { IShopOfferAdmin } from '../offer.types';
import type { IShopRequestDetail } from '../request.types';

export interface IShopOfferForm {
  validUntil: string;
  depositType: string;
  depositValue: string;
  shipping: string;
  message: string;
  /** One price per position, in the request's order (text, "12,50"). */
  prices: string[];
}

export const money = (cents: number | null) =>
  cents === null ? '' : (cents / 100).toFixed(2).replace('.', ',');

const inDays = (days: number) => {
  const date = new Date(Date.now() + days * 86_400_000);
  return date.toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });
};

/** Offer of a request and its form; a new offer starts from the request positions. */
export const useShopOfferForm = (request: IShopRequestDetail, open: boolean) => {
  const [offer, setOffer] = useState<IShopOfferAdmin | null>(null);
  const [form, setForm] = useState<IShopOfferForm | null>(null);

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

  const set = <K extends keyof IShopOfferForm>(key: K, value: IShopOfferForm[K]) =>
    setForm(previous => (previous ? { ...previous, [key]: value } : previous));

  return { offer, setOffer, form, set };
};
