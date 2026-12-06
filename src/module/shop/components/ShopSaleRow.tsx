import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  type IShopSaleRow,
  SHOP_SALE_DELIVERY_STATUSES,
  SHOP_SALE_PAYMENT_STATUSES,
  SHOP_SALE_STATUSES,
} from '../sale.types';
import { ShopSelect } from './ShopSelect';

/** Shop order line: customer, amount; status, payment and delivery change in place. */
export const ShopSaleRow: React.FC<{
  sale: IShopSaleRow;
  onChange: (field: 'status' | 'payment' | 'delivery', value: string) => void;
}> = ({ sale, onChange }) => {
  const { t, i18n } = useTranslation('shop');
  const amount = (sale.total / 100).toLocaleString(i18n.language, {
    style: 'currency',
    currency: 'EUR',
  });
  // Pickup is handed over, shipping is sent: each has its own delivery state.
  const deliveryValues = sale.pickup
    ? SHOP_SALE_DELIVERY_STATUSES.filter(value => value !== 'shipped')
    : SHOP_SALE_DELIVERY_STATUSES.filter(value => value !== 'picked_up');

  return (
    <div className="border-b border-border/50 px-4 py-3">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-body font-bold">{sale.name || sale.number}</span>
        <span className="text-caption text-muted-foreground tabular-nums">
          {sale.number} · {amount} · {t(`sales.kind.${sale.paymentKind}`)}
          {sale.pickup ? ` · ${t('sales.pickup')}` : ''}
        </span>
      </div>
      {sale.lines.length > 0 && (
        <ul className="mt-2 flex flex-col gap-0.5 text-caption text-muted-foreground">
          {sale.lines.map((line, index) => (
            <li key={`${line.title}-${index}`}>
              {line.quantity} × {line.title}
              {line.variantLabel ? ` (${line.variantLabel})` : ''}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ShopSelect
          id={`shop-sale-status-${sale.id}`}
          label={t('sales.statusLabel')}
          value={sale.status}
          options={SHOP_SALE_STATUSES.map(value => ({ value, label: t(`sales.status.${value}`) }))}
          onChange={value => onChange('status', value)}
        />
        <ShopSelect
          id={`shop-sale-payment-${sale.id}`}
          label={t('sales.paymentLabel')}
          value={sale.paymentStatus}
          options={SHOP_SALE_PAYMENT_STATUSES.map(value => ({
            value,
            label: t(`sales.payment.${value}`),
          }))}
          onChange={value => onChange('payment', value)}
        />
        <ShopSelect
          id={`shop-sale-delivery-${sale.id}`}
          label={t('sales.deliveryLabel')}
          value={sale.deliveryStatus}
          options={deliveryValues.map(value => ({ value, label: t(`sales.delivery.${value}`) }))}
          onChange={value => onChange('delivery', value)}
        />
      </div>
    </div>
  );
};
