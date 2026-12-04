import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopFieldSet } from '../field.types';
import { useShopFields } from '../hooks/use.shop.fields';
import { ShopFieldSetDrawer } from './ShopFieldSetDrawer';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopFieldArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopFields();
  const [edit, setEdit] = useState<{ set: IShopFieldSet | null; open: boolean; key: number }>({
    set: null,
    open: false,
    key: 0,
  });
  const open = (set: IShopFieldSet | null) =>
    setEdit(previous => ({ set, open: true, key: previous.key + 1 }));
  const sets = admin.sets;

  return (
    <AdminPage slot="admin-shop-fields">
      {sets && (
        <ShopSmartBar
          info={t('fields.count', { count: sets.length })}
          action={t('fields.add')}
          onAction={() => open(null)}
        />
      )}
      <AdminPanel flush={true}>
        {!sets && <ShopLoadState error={admin.error} onRetry={admin.retry} />}
        {sets?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('fields.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('fields.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {sets?.map(set => (
          <ShopRow
            key={set.id}
            title={set.name}
            value={set.fields.map(field => field.label).join(', ') || t('fields.noFields')}
            onClick={() => open(set)}
          />
        ))}
      </AdminPanel>
      <ShopFieldSetDrawer
        key={edit.key}
        admin={admin}
        set={edit.set}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </AdminPage>
  );
};
