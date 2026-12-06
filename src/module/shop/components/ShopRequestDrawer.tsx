import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { SHOP_DETAIL_DRAWER } from '../const';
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
        direction="right"
        contentProps={SHOP_DETAIL_DRAWER}
        busy={busy}
        submitLabel={t('save')}
        submitDisabled={!detail || current === detail.status}
        footer={
          detail ? (
            <Button
              variant="outline"
              size="xl"
              className="w-full"
              onClick={() => setOfferOpen(true)}
            >
              {t('offer.open')}
            </Button>
          ) : undefined
        }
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
          <Tabs defaultValue="details" className="flex flex-col gap-4">
            <AdminTabsBar
              label={t('detailTabs.label')}
              fill={true}
              tabs={[
                { value: 'details', label: t('detailTabs.details') },
                { value: 'status', label: t('detailTabs.status') },
              ]}
            />
            <TabsContent value="details" className="mt-0">
              <ShopRequestDetail request={detail} />
            </TabsContent>
            <TabsContent value="status" className="mt-0">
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
            </TabsContent>
          </Tabs>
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
