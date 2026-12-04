import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useItemMeta } from '../hooks/use.item.meta';
import { useShopItems } from '../hooks/use.shop.items';
import type { IShopItemSummary } from '../item.types';
import { ShopItemDrawer } from './ShopItemDrawer';
import { ShopItemFilters } from './ShopItemFilters';
import { ShopItemList } from './ShopItemList';
import { ShopLoadState } from './ShopLoadState';

export const ShopItemArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const list = useShopItems();
  const { meta, error, retry } = useItemMeta();
  const [edit, setEdit] = useState<{
    item: IShopItemSummary | null;
    open: boolean;
    key: number;
  }>({ item: null, open: false, key: 0 });
  const open = (item: IShopItemSummary | null) =>
    setEdit(previous => ({ item, open: true, key: previous.key + 1 }));

  return (
    <AdminPage slot="admin-shop-items">
      <Button size="xl" fullWidth disabled={!meta} onClick={() => open(null)}>
        <Plus className="size-4" />
        {t('items.add')}
      </Button>
      <AdminPanel flush={true}>
        {meta ? (
          <>
            <ShopItemFilters list={list} />
            <ShopItemList list={list} onOpen={open} />
          </>
        ) : (
          <ShopLoadState error={error} onRetry={retry} />
        )}
      </AdminPanel>
      {meta && edit.key > 0 && (
        <ShopItemDrawer
          key={edit.key}
          item={edit.item}
          meta={meta}
          open={edit.open}
          onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
          onChanged={list.reload}
        />
      )}
    </AdminPage>
  );
};
