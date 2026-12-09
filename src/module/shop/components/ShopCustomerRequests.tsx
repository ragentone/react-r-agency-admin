import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { IShopCustomerRequest } from '../customer.types';

/** Requests of this customer, newest first. A tap opens the request drawer. */
export const ShopCustomerRequests = ({
  requests,
  onOpen,
}: {
  requests: IShopCustomerRequest[];
  onOpen: (id: string) => void;
}) => {
  const { i18n, t } = useTranslation('shop');
  if (requests.length === 0) {
    return <p className="text-muted-foreground">{t('customers.requests.empty')}</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-border/50 rounded-lg border border-border/50">
      {requests.map(request => (
        <li key={request.id}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
            onClick={() => onOpen(request.id)}
          >
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-bold">{request.number}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {new Date(request.createdAt).toLocaleDateString(i18n.language)}
              </span>
            </div>
            <span className="flex shrink-0 items-center gap-2">
              <Badge variant={request.status === 'new' ? 'default' : 'secondary'}>
                {t(`requests.status.${request.status}`, { defaultValue: request.status })}
              </Badge>
              <ChevronRight className="size-4 text-muted-foreground" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};
