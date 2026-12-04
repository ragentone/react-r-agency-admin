import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ShopAdmin } from '../hooks/use.shop.admin';
import type { IShopTaxRate } from '../types';
import { ShopRow } from './ShopRow';
import { ShopSmartBar } from './ShopSmartBar';
import { ShopTaxDrawer } from './ShopTaxDrawer';

export const ShopTaxTab: React.FC<{ admin: ShopAdmin; taxRates: IShopTaxRate[] }> = ({
  admin,
  taxRates,
}) => {
  const { t, i18n } = useTranslation('shop');
  const [edit, setEdit] = useState<{ rate: IShopTaxRate | null; open: boolean; key: number }>({
    rate: null,
    open: false,
    key: 0,
  });
  const percent = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 2 });
  const open = (rate: IShopTaxRate | null) =>
    setEdit(previous => ({ rate, open: true, key: previous.key + 1 }));

  return (
    <div className="space-y-4">
      <ShopSmartBar action={t('taxes.add')} onAction={() => open(null)} />
      <AdminPanel title={t('tabs.taxes')} flush={true}>
        {taxRates.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('taxes.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('taxes.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {taxRates.map(rate => (
          <ShopRow
            key={rate.id}
            title={rate.name}
            value={`${percent.format(rate.rate / 100)} %`}
            badge={rate.isDefault && <Badge variant="secondary">{t('taxes.default')}</Badge>}
            onClick={() => open(rate)}
          />
        ))}
      </AdminPanel>
      <ShopTaxDrawer
        key={edit.key}
        admin={admin}
        rate={edit.rate}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </div>
  );
};
