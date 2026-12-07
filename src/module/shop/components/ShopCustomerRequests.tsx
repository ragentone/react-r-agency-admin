import { useTranslation } from 'react-i18next';

import type { IShopCustomerRequest } from '../customer.types';

/** Requests of this customer, newest first as delivered by the backend. */
export const ShopCustomerRequests = ({ requests }: { requests: IShopCustomerRequest[] }) => {
  const { i18n, t } = useTranslation('shop');
  if (requests.length === 0) {
    return <p className="text-muted-foreground">{t('customers.requests.empty')}</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-border/50 rounded-lg border border-border/50">
      {requests.map(request => (
        <li key={request.id} className="flex justify-between gap-3 px-3 py-2">
          <span className="font-bold">{request.number}</span>
          <span className="text-muted-foreground">
            {t(`requests.status.${request.status}`, { defaultValue: request.status })}
            {' · '}
            {new Date(request.createdAt).toLocaleDateString(i18n.language)}
          </span>
        </li>
      ))}
    </ul>
  );
};
