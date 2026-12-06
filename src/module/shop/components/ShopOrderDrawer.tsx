import { AppFormDrawer } from '@ui/patterns/drawer';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { SHOP_DETAIL_DRAWER } from '../const';
import { SHOP_PAYMENT_STATUSES } from '../offer.types';
import { type IShopOrderRow, SHOP_ORDER_STATUSES } from '../order.types';
import { ShopSelect } from './ShopSelect';

type Field = 'status' | 'payment';
type Draft = Partial<Record<Field, string>>;
type Result = { ok: boolean; error?: string | null };

/** Order details. Changes stay in the drawer until the save button is pressed. */
export const ShopOrderDrawer: React.FC<{
  order: IShopOrderRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (changes: Draft) => Promise<Result>;
}> = ({ order, open, onOpenChange, onSave }) => {
  const { t, i18n } = useTranslation('shop');
  const [draft, setDraft] = useState<Draft>({});
  const [busy, setBusy] = useState(false);
  if (!order) return null;

  const value = (field: Field): string =>
    draft[field] ?? (field === 'status' ? order.status : order.paymentStatus);
  const amount = (order.total / 100).toLocaleString(i18n.language, {
    style: 'currency',
    currency: 'EUR',
  });
  const facts = [
    [t('orders.columns.order'), order.number],
    [t('orders.columns.offer'), order.requestNumber],
    [t('orders.columns.total'), amount],
  ];

  const close = (next: boolean) => {
    if (!next) setDraft({});
    onOpenChange(next);
  };

  const save = async () => {
    setBusy(true);
    const result = await onSave(draft);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    setDraft({});
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={close}
      title={order.customerName || order.number}
      description={order.number}
      size="full"
      direction="right"
      contentProps={SHOP_DETAIL_DRAWER}
      submitLabel={t('save')}
      busy={busy}
      submitDisabled={Object.keys(draft).length === 0}
      onSubmit={() => void save()}
    >
      <Tabs defaultValue="details" className="flex flex-col gap-4">
        <AdminTabsBar
          label={t('detailTabs.label')}
          fill={true}
          tabs={[
            { value: 'details', label: t('detailTabs.details') },
            { value: 'status', label: t('detailTabs.status') },
          ]}
        />
        <TabsContent value="details" className="mt-0 flex flex-col gap-6">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-body">
            {facts.map(([label, text]) => (
              <React.Fragment key={label}>
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="tabular-nums">{text}</dd>
              </React.Fragment>
            ))}
          </dl>
        </TabsContent>
        <TabsContent value="status" className="mt-0">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ShopSelect
              id={`shop-order-drawer-status-${order.id}`}
              label={t('orders.statusLabel')}
              value={value('status')}
              options={SHOP_ORDER_STATUSES.map(item => ({
                value: item,
                label: t(`orders.status.${item}`),
              }))}
              onChange={next => setDraft(current => ({ ...current, status: next }))}
            />
            <ShopSelect
              id={`shop-order-drawer-payment-${order.id}`}
              label={t('offer.payment.label')}
              value={value('payment')}
              options={SHOP_PAYMENT_STATUSES.map(item => ({
                value: item,
                label: t(`offer.payment.${item}`),
              }))}
              onChange={next => setDraft(current => ({ ...current, payment: next }))}
            />
          </div>
        </TabsContent>
      </Tabs>
    </AppFormDrawer>
  );
};
