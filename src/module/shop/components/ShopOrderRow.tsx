import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_PAYMENT_STATUSES } from '../offer.types';
import { type IShopOrderRow,SHOP_ORDER_STATUSES } from '../order.types';
import { ShopSelect } from './ShopSelect';

/** Order line: customer, numbers and amount; status and payment change in place. */
export const ShopOrderRow: React.FC<{
  order: IShopOrderRow;
  onStatus: (status: string) => void;
  onPayment: (status: string) => void;
}> = ({ order, onStatus, onPayment }) => {
  const { t, i18n } = useTranslation('shop');
  const amount = (order.total / 100).toLocaleString(i18n.language, {
    style: 'currency',
    currency: 'EUR',
  });
  return (
    <div className="border-b border-border/50 px-4 py-3">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-body font-bold">{order.customerName || order.number}</span>
        <span className="text-caption text-muted-foreground tabular-nums">
          {order.number} · {order.requestNumber} · {amount}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ShopSelect
          id={`shop-order-status-${order.id}`}
          label={t('orders.statusLabel')}
          value={order.status}
          options={SHOP_ORDER_STATUSES.map(value => ({
            value,
            label: t(`orders.status.${value}`),
          }))}
          onChange={onStatus}
        />
        <ShopSelect
          id={`shop-order-payment-${order.id}`}
          label={t('offer.payment.label')}
          value={order.paymentStatus}
          options={SHOP_PAYMENT_STATUSES.map(value => ({
            value,
            label: t(`offer.payment.${value}`),
          }))}
          onChange={onPayment}
        />
      </div>
    </div>
  );
};
