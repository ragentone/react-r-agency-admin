import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useShopOfferActions } from '../hooks/use.shop.offer.actions';
import { useShopOfferForm } from '../hooks/use.shop.offer.form';
import type { IShopRequestDetail } from '../request.types';
import { ShopOfferFields } from './ShopOfferFields';

/** Offer for a request: prices, validity, deposit, texts. Locked once sent. */
export const ShopOfferDrawer: React.FC<{
  request: IShopRequestDetail;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ request, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [busy, setBusy] = useState(false);
  const { offer, setOffer, form, set } = useShopOfferForm(request, open);
  const { save, payment, withdraw } = useShopOfferActions({
    request,
    offer,
    setOffer,
    form,
    setBusy,
    onChanged,
    onOpenChange,
  });
  const locked = Boolean(offer && offer.status !== 'draft');

  const withdrawButton =
    offer?.status === 'sent' ? (
      <ConfirmPopoverButton
        type="button"
        variant="outline"
        size="xl"
        side="top"
        title={t('offer.withdrawTitle')}
        confirmLabel={t('offer.withdraw')}
        onConfirm={() => void withdraw()}
      >
        {t('offer.withdraw')}
      </ConfirmPopoverButton>
    ) : undefined;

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
        ) : (
          withdrawButton
        )
      }
      onSubmit={() => void save(false)}
    >
      {!form && <p className="text-body text-muted-foreground">{t('offer.loading')}</p>}
      {form && (
        <ShopOfferFields
          request={request}
          form={form}
          offer={offer}
          locked={locked}
          set={set}
          onPayment={value => void payment(value)}
        />
      )}
    </AppFormDrawer>
  );
};
