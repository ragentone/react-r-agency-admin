import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useShopRequestDetail } from '../hooks/use.shop.request.detail';
import { ShopRequestApi } from '../request.api';
import { SHOP_REQUEST_STATUSES, type ShopRequestStatus } from '../request.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopOfferDrawer } from './ShopOfferDrawer';
import { ShopRequestDetail } from './ShopRequestDetail';
import { ShopSelect } from './ShopSelect';

/** Read a request, change its status, or delete it. Remount (`key`) per request. */
export const ShopRequestDrawer: React.FC<{
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ id, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const { detail, error, retry } = useShopRequestDetail(id);
  const [status, setStatus] = useState<ShopRequestStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const current = status ?? detail?.status ?? 'new';
  const [offerOpen, setOfferOpen] = useState(false);

  const finish = (result: { ok: boolean; error?: string }) => {
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    onChanged();
    onOpenChange(false);
  };

  const save = async () => {
    if (!id) return;
    setBusy(true);
    finish(await ShopRequestApi.setStatus(id, current));
  };

  const remove = async () => {
    if (!id) return;
    setBusy(true);
    finish(await ShopRequestApi.remove(id));
  };

  return (
    <>
      <AppFormDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={detail?.number ?? t('requests.title')}
        size="full"
        busy={busy}
        submitLabel={t('save')}
        submitDisabled={!detail || current === detail.status}
        secondaryAction={
          detail ? (
            <ConfirmPopoverButton
              type="button"
              variant="outline"
              size="xl"
              side="top"
              confirmVariant="destructive"
              title={t('requests.deleteTitle')}
              confirmLabel={t('delete')}
              onConfirm={() => void remove()}
            >
              {t('delete')}
            </ConfirmPopoverButton>
          ) : undefined
        }
        onSubmit={() => void save()}
      >
        {!detail && <ShopLoadState error={error} onRetry={retry} />}
        {detail && (
          <div className="flex flex-col gap-6">
            <ShopRequestDetail request={detail} />
            <Button variant="outline" size="xl" onClick={() => setOfferOpen(true)}>
              {t('offer.open')}
            </Button>
            <ShopSelect
              id="shop-request-status"
              label={t('requests.status.label')}
              value={current}
              options={SHOP_REQUEST_STATUSES.map(value => ({
                value,
                label: t(`requests.status.${value}`),
              }))}
              onChange={value => setStatus(value as ShopRequestStatus)}
            />
          </div>
        )}
      </AppFormDrawer>
      {detail && (
        <ShopOfferDrawer
          request={detail}
          open={offerOpen}
          onOpenChange={setOfferOpen}
          onChanged={onChanged}
        />
      )}
    </>
  );
};
