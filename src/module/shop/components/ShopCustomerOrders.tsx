import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { useTranslation } from 'react-i18next';

import type { IShopCustomerOrder } from '../customer.types';

/** Orders of the customer's account (total in cents). Guests have none until the e-mail is confirmed. */
export const ShopCustomerOrders = ({
  orders,
  account,
}: {
  orders: IShopCustomerOrder[];
  account: boolean;
}) => {
  const { i18n, t } = useTranslation('shop');
  if (orders.length === 0) {
    return (
      <p className="text-muted-foreground">
        {t(account ? 'customers.orders.empty' : 'customers.orders.guest')}
      </p>
    );
  }
  const money = new Intl.NumberFormat(i18n.language, { style: 'currency', currency: 'EUR' });

  return (
    <ul className="flex flex-col divide-y divide-border/50 rounded-lg border border-border/50">
      {orders.map(order => (
        <li key={order.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-bold">{order.number}</span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {new Date(order.createdAt).toLocaleDateString(i18n.language)}
            </span>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="font-semibold tabular-nums">{money.format(order.total / 100)}</span>
            <Badge variant="outline" className="border-border/50">
              {t(`orders.status.${order.status}`, { defaultValue: order.status })}
            </Badge>
          </div>
        </li>
      ))}
    </ul>
  );
};
