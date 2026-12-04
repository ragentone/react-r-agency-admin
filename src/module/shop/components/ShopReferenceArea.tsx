import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ShopMoveDirection } from '../category.types';
import { useShopReferences } from '../hooks/use.shop.references';
import type { IShopReference } from '../reference.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopReferenceDrawer } from './ShopReferenceDrawer';
import { ShopReferenceRow } from './ShopReferenceRow';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopReferenceArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopReferences();
  const [edit, setEdit] = useState<{
    reference: IShopReference | null;
    open: boolean;
    key: number;
  }>({ reference: null, open: false, key: 0 });
  const open = (reference: IShopReference | null) =>
    setEdit(previous => ({ reference, open: true, key: previous.key + 1 }));
  const move = async (id: string, direction: ShopMoveDirection) => {
    const result = await admin.move(id, direction);
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
  };
  const list = admin.data?.references;

  return (
    <AdminPage slot="admin-shop-references">
      {list && (
        <ShopSmartBar
          info={t('references.count', { count: list.length })}
          action={t('references.add')}
          onAction={() => open(null)}
        />
      )}
      <AdminPanel flush={true}>
        {!list && <ShopLoadState error={admin.error} onRetry={admin.retry} />}
        {list?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('references.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('references.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {list?.map((reference, index) => (
          <ShopReferenceRow
            key={reference.id}
            reference={reference}
            first={index === 0}
            last={index === list.length - 1}
            disabled={admin.saving}
            onEdit={() => open(reference)}
            onMove={direction => void move(reference.id, direction)}
          />
        ))}
      </AdminPanel>
      <ShopReferenceDrawer
        key={edit.key}
        admin={admin}
        categories={admin.data?.categories ?? []}
        reference={edit.reference}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </AdminPage>
  );
};
