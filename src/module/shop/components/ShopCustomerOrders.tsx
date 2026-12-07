import { useTranslation } from 'react-i18next';

import type { IShopCustomerOrder } from '../customer.types';

/** Orders of the customer's account, total is in cents. */
export const ShopCustomerOrders = ({ orders }: { orders: IShopCustomerOrder[] }) => {
  const { i18n, t } = useTranslation('shop');
  if (orders.length === 0) {
    return <p className="text-muted-foreground">{t('customers.orders.empty')}</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-border/50 rounded-lg border border-border/50">
      {orders.map(order => (
        <li key={order.id} className="flex justify-between gap-3 px-3 py-2">
          <span className="font-bold">{order.number}</span>
          <span className="text-muted-foreground tabular-nums">
            {new Intl.NumberFormat(i18n.language, { style: 'currency', currency: 'EUR' }).format(order.total / 100)}
            {' · '}
            {new Date(order.createdAt).toLocaleDateString(i18n.language)}
          </span>
        </li>
      ))}
    </ul>
  );
};
