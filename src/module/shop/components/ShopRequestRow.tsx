import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopRequestRow } from '../request.types';
import { ShopRow } from './ShopRow';

/** Inbox line: customer, number and date; a tap opens the request. */
export const ShopRequestRow: React.FC<{
  request: IShopRequestRow;
  onOpen: () => void;
}> = ({ request, onOpen }) => {
  const { t, i18n } = useTranslation('shop');
  const date = new Date(request.createdAt).toLocaleString(i18n.language, {
    dateStyle: 'short',
    timeStyle: 'short',
  });
  return (
    <ShopRow
      title={request.customer || request.number}
      value={`${request.number} · ${date} · ${t('requests.positions', { count: request.count })}`}
      badge={
        <Badge variant={request.status === 'new' ? 'default' : 'secondary'}>
          {t(`requests.status.${request.status}`)}
        </Badge>
      }
      onClick={onOpen}
    />
  );
};
