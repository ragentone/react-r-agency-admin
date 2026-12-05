import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { parseMoney } from '../item.form';
import { ShopOfferApi } from '../offer.api';
import type { IShopOfferAdmin, ShopPaymentStatus } from '../offer.types';
import type { IShopRequestDetail } from '../request.types';
import type { IShopOfferForm } from './use.shop.offer.form';

interface IShopOfferActionsArgs {
  request: IShopRequestDetail;
  offer: IShopOfferAdmin | null;
  setOffer: (offer: IShopOfferAdmin) => void;
  form: IShopOfferForm | null;
  setBusy: (busy: boolean) => void;
  onChanged: () => void;
  onOpenChange: (open: boolean) => void;
}

/** Save, send, withdraw and payment of the offer drawer. */
export const useShopOfferActions = ({
  request,
  offer,
  setOffer,
  form,
  setBusy,
  onChanged,
  onOpenChange,
}: IShopOfferActionsArgs) => {
  const { t } = useTranslation('shop');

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
    setOffer({ ...offer, order: { ...offer.order, paymentStatus: status as ShopPaymentStatus } });
    onChanged();
  };

  /* Takes a sent offer back to draft, so it can be changed and sent again. */
  const withdraw = async () => {
    if (!offer) return;
    setBusy(true);
    const result = await ShopOfferApi.withdraw(request.id);
    setBusy(false);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    setOffer({ ...offer, status: 'draft' });
    toast.success(t('offer.withdrawn'));
    onChanged();
  };

  return { save, payment, withdraw };
};
