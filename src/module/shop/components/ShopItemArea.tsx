import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useItemMeta } from '../hooks/use.item.meta';
import { useShopItems } from '../hooks/use.shop.items';
import type { IShopItemSummary } from '../item.types';
import { clearItemJump, readItemJump, SHOP_JUMP_EVENT } from '../shop.jump';
import { ShopItemBulkBar } from './ShopItemBulkBar';
import { ShopItemDrawer } from './ShopItemDrawer';
import { ShopItemFilters } from './ShopItemFilters';
import { ShopItemList } from './ShopItemList';
import { ShopLoadState } from './ShopLoadState';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopItemArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const list = useShopItems();
  const { meta, error, retry } = useItemMeta();
  // A search hit from another page opens its drawer at once.
  const [edit, setEdit] = useState<{
    item: IShopItemSummary | null;
    open: boolean;
    key: number;
  }>(() => {
    const item = readItemJump();
    return item ? { item, open: true, key: 1 } : { item: null, open: false, key: 0 };
  });
  useEffect(() => {
    if (readItemJump()) clearItemJump();
    const onJump = () => {
      const item = readItemJump();
      if (!item) return;
      clearItemJump();
      setEdit(previous => ({ item, open: true, key: previous.key + 1 }));
    };
    window.addEventListener(SHOP_JUMP_EVENT, onJump);
    return () => window.removeEventListener(SHOP_JUMP_EVENT, onJump);
  }, []);
  const open = (item: IShopItemSummary | null) =>
    setEdit(previous => ({ item, open: true, key: previous.key + 1 }));

  return (
    <AdminPage slot="admin-shop-items">
      <ShopSmartBar
        info={list.page ? t('items.count', { count: list.page.total }) : undefined}
        action={t('items.add')}
        search={true}
        disabled={!meta}
        onAction={() => open(null)}
      />
      <AdminPanel flush={true}>
        {meta ? (
          <>
            <ShopItemFilters list={list} />
            <ShopItemBulkBar list={list} meta={meta} />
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
          onDuplicated={open}
        />
      )}
    </AdminPage>
  );
};
