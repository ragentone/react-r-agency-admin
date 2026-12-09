import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useTextBlockText } from '../../text-blocks/text.block.resolve';
import { useShopVariants } from '../hooks/use.shop.variants';
import type { IShopVariantGroup } from '../variant.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';
import { ShopSmartBar } from './ShopSmartBar';
import { ShopVariantGroupDrawer } from './ShopVariantGroupDrawer';

/** Property groups (e.g. wood, size) that articles offer as variants. */
export const ShopVariantArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopVariants();
  const text = useTextBlockText();
  const [edit, setEdit] = useState<{ group: IShopVariantGroup | null; open: boolean; key: number }>(
    {
      group: null,
      open: false,
      key: 0,
    }
  );
  const open = (group: IShopVariantGroup | null) =>
    setEdit(previous => ({ group, open: true, key: previous.key + 1 }));
  const groups = admin.groups;

  return (
    <AdminPage slot="admin-shop-variants">
      {groups && (
        <ShopSmartBar
          info={t('variants.count', { count: groups.length })}
          action={t('variants.add')}
          onAction={() => open(null)}
        />
      )}
      <AdminPanel flush={true}>
        {!groups && <ShopLoadState error={admin.error} onRetry={admin.retry} />}
        {groups?.length === 0 && (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('variants.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('variants.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        {groups?.map(group => (
          <ShopRow
            key={group.id}
            title={text(group.name)}
            value={
              group.options.map(option => text(option.label)).join(', ') || t('variants.noOptions')
            }
            onClick={() => open(group)}
          />
        ))}
      </AdminPanel>
      <ShopVariantGroupDrawer
        key={edit.key}
        admin={admin}
        group={edit.group}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </AdminPage>
  );
};
