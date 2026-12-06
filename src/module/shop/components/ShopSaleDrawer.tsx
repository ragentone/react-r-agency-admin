import { AppFormDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { SHOP_DETAIL_DRAWER } from '../const';
import { downloadPdf } from '../download';
import { ShopSaleApi } from '../sale.api';
import {
  type IShopSaleRow,
  SHOP_SALE_DELIVERY_STATUSES,
  SHOP_SALE_PAYMENT_STATUSES,
  SHOP_SALE_STATUSES,
} from '../sale.types';
import { ShopSaleLines } from './ShopSaleLines';
import { ShopSelect } from './ShopSelect';

type Field = 'status' | 'payment' | 'delivery';
type Draft = Partial<Record<Field, string>>;
type Result = { ok: boolean; error?: string | null };

const SALE_KEY = {
  status: 'status',
  payment: 'paymentStatus',
  delivery: 'deliveryStatus',
} as const;

/** Order details. Changes stay in the drawer until the save button is pressed. */
export const ShopSaleDrawer: React.FC<{
  sale: IShopSaleRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (changes: Draft) => Promise<Result>;
}> = ({ sale, open, onOpenChange, onSave }) => {
  const { t, i18n } = useTranslation('shop');
  const [draft, setDraft] = useState<Draft>({});
  const [busy, setBusy] = useState(false);
  if (!sale) return null;

  const value = (field: Field): string => draft[field] ?? sale[SALE_KEY[field]];
  // Pickup is handed over, shipping is sent: each has its own delivery state.
  const deliveryValues = sale.pickup
    ? SHOP_SALE_DELIVERY_STATUSES.filter(item => item !== 'shipped')
    : SHOP_SALE_DELIVERY_STATUSES.filter(item => item !== 'picked_up');
  const amount = (sale.total / 100).toLocaleString(i18n.language, {
    style: 'currency',
    currency: 'EUR',
  });
  const facts = [
    [t('sales.columns.order'), sale.number],
    [t('sales.columns.date'), new Date(sale.createdAt).toLocaleDateString(i18n.language)],
    [
      t('sales.columns.kind'),
      `${t(`sales.kind.${sale.paymentKind}`)}${sale.pickup ? ` · ${t('sales.pickup')}` : ''}`,
    ],
  ];
  // Delivery address for shipping; the billing address only when it differs.
  if (!sale.pickup && sale.street) {
    facts.push([
      t('sales.deliveryAddress'),
      `${sale.name}, ${sale.street}, ${sale.zip} ${sale.city}`,
    ]);
  }
  if (sale.billingStreet) {
    facts.push([
      t('sales.billingAddress'),
      `${sale.billingName}, ${sale.billingStreet}, ${sale.billingZip} ${sale.billingCity}`,
    ]);
  }
  // Business orders: company, USt-IdNr. and the VAT part; consumer orders show none of them.
  if (sale.company) facts.push([t('sales.company'), sale.company]);
  if (sale.vatId) facts.push([t('sales.vatIdLabel'), sale.vatId]);
  if (sale.taxTotal > 0) {
    const net = ((sale.total - sale.taxTotal) / 100).toLocaleString(i18n.language, {
      style: 'currency',
      currency: 'EUR',
    });
    facts.push([t('sales.totalNet'), net]);
  }
  // Per rate when known (they add up to the total); the total only for older orders.
  if (sale.taxTotal > 0 && sale.taxByRate.length === 0) {
    const vat = (sale.taxTotal / 100).toLocaleString(i18n.language, {
      style: 'currency',
      currency: 'EUR',
    });
    facts.push([t('sales.tax'), vat]);
  }

  for (const row of sale.taxByRate) {
    facts.push([
      t('sales.vatRate', {
        rate: (row.rate / 100).toLocaleString(i18n.language, { maximumFractionDigits: 2 }),
      }),
      (row.taxCents / 100).toLocaleString(i18n.language, { style: 'currency', currency: 'EUR' }),
    ]);
  }
  // Last: the gross total, after net and VAT.
  facts.push([t('sales.totalGross'), amount]);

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

  const downloadInvoice = async () => {
    const result = await ShopSaleApi.invoice(sale.id);
    if (!result.ok || !result.data) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    downloadPdf(result.data.pdf, `${result.data.number}.pdf`);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={close}
      title={sale.name || sale.number}
      description={sale.number}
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
            { value: 'positions', label: t('detailTabs.positions') },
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
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => void downloadInvoice()}
          >
            {t('sales.invoice')}
          </Button>
        </TabsContent>
        <TabsContent value="status" className="mt-0">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <ShopSelect
              id={`shop-sale-drawer-status-${sale.id}`}
              label={t('sales.statusLabel')}
              value={value('status')}
              options={SHOP_SALE_STATUSES.map(item => ({
                value: item,
                label: t(`sales.status.${item}`),
              }))}
              onChange={next => setDraft(current => ({ ...current, status: next }))}
            />
            <ShopSelect
              id={`shop-sale-drawer-payment-${sale.id}`}
              label={t('sales.paymentLabel')}
              value={value('payment')}
              options={SHOP_SALE_PAYMENT_STATUSES.map(item => ({
                value: item,
                label: t(`sales.payment.${item}`),
              }))}
              onChange={next => setDraft(current => ({ ...current, payment: next }))}
            />
            <ShopSelect
              id={`shop-sale-drawer-delivery-${sale.id}`}
              label={t('sales.deliveryLabel')}
              value={value('delivery')}
              options={deliveryValues.map(item => ({
                value: item,
                label: t(`sales.delivery.${item}`),
              }))}
              onChange={next => setDraft(current => ({ ...current, delivery: next }))}
            />
          </div>
        </TabsContent>
        <TabsContent value="positions" className="mt-0">
          <ShopSaleLines lines={sale.lines} />
        </TabsContent>
      </Tabs>
    </AppFormDrawer>
  );
};
