import { AppFormDrawer } from '@ui/patterns/drawer';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { SHOP_DETAIL_DRAWER } from '../const';
import { ShopCustomerApi } from '../customer.api';
import { useShopCustomerDetail } from '../hooks/use.shop.customer.detail';
import { ShopCustomerOrders } from './ShopCustomerOrders';
import { type IShopCustomerDraft, ShopCustomerProfile } from './ShopCustomerProfile';
import { ShopCustomerRequests } from './ShopCustomerRequests';
import { ShopLoadState } from './ShopLoadState';
import { ShopRequestDrawer } from './ShopRequestDrawer';

/** Customer record in tabs: profile (always editable), orders, requests. Remount (`key`) per customer. */
export const ShopCustomerDrawer: React.FC<{
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ id, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const { detail, error, reload } = useShopCustomerDetail(id);
  const [draft, setDraft] = useState<IShopCustomerDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const [request, setRequest] = useState<{ id: string | null; open: boolean }>({
    id: null,
    open: false,
  });

  const values = draft ?? { name: detail?.name ?? '', phone: detail?.phone ?? '' };
  const dirty = !!detail && (values.name !== detail.name || values.phone !== detail.phone);

  const save = async () => {
    if (!detail || !dirty) return;
    setBusy(true);
    const result = await ShopCustomerApi.save(detail.id, {
      name: values.name.trim(),
      phone: values.phone.trim(),
    });
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('customers.saved'));
    setDraft(null);
    reload();
    onChanged();
  };

  return (
    <>
      <AppFormDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={detail?.name ?? t('customers.title')}
        description={detail?.number}
        size="full"
        direction="right"
        contentProps={SHOP_DETAIL_DRAWER}
        busy={busy}
        submitLabel={t('save')}
        submitDisabled={!dirty || !values.name.trim()}
        onSubmit={() => void save()}
      >
        {!detail && <ShopLoadState error={error} onRetry={reload} />}
        {detail && (
          <Tabs defaultValue="profile" className="flex flex-col gap-4">
            <AdminTabsBar
              label={t('detailTabs.label')}
              fill={true}
              tabs={[
                { value: 'profile', label: t('customers.tabs.profile') },
                { value: 'orders', label: t('customers.tabs.orders'), count: detail.orders.length },
                {
                  value: 'requests',
                  label: t('customers.tabs.requests'),
                  count: detail.requests.length,
                },
              ]}
            />
            <TabsContent value="profile" className="mt-0">
              <ShopCustomerProfile detail={detail} values={values} onChange={setDraft} />
            </TabsContent>
            <TabsContent value="orders" className="mt-0">
              <ShopCustomerOrders orders={detail.orders} account={detail.account} />
            </TabsContent>
            <TabsContent value="requests" className="mt-0">
              <ShopCustomerRequests
                requests={detail.requests}
                onOpen={requestId => setRequest({ id: requestId, open: true })}
              />
            </TabsContent>
          </Tabs>
        )}
      </AppFormDrawer>
      <ShopRequestDrawer
        key={request.id ?? ''}
        id={request.id}
        open={request.open}
        onOpenChange={value => setRequest(previous => ({ ...previous, open: value }))}
        onChanged={() => {
          reload();
          onChanged();
        }}
      />
    </>
  );
};
