import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopSales } from '../hooks/use.shop.sales';
import { ShopLoadState } from './ShopLoadState';
import { ShopSaleRow } from './ShopSaleRow';

/** Orders from the shop cart (Produkte): status, payment and delivery per order. */
export const ShopSaleArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const { rows, error, reload, update } = useShopSales();
  const [failed, setFailed] = useState<string | null>(null);

  const change = async (
    id: string,
    field: 'status' | 'payment' | 'delivery',
    value: string
  ) => {
    const result = await update(id, field, value);
    setFailed(result.ok ? null : (result.error ?? 'error.unknown'));
  };

  return (
    <section className="flex flex-col gap-3">
      <h2 className="px-1 text-caption font-bold text-muted-foreground">{t('sales.title')}</h2>
      {failed && (
        <p role="alert" className="text-caption text-destructive">
          {t(failed)}
        </p>
      )}
      <AdminPanel flush={true}>
        {!rows && <ShopLoadState error={error} onRetry={reload} />}
        {rows?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('sales.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('sales.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {rows?.map(sale => (
          <ShopSaleRow
            key={sale.id}
            sale={sale}
            onChange={(field, value) => void change(sale.id, field, value)}
          />
        ))}
      </AdminPanel>
    </section>
  );
};
