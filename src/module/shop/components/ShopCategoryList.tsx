import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopCategory, ShopMoveDirection } from '../category.types';
import type { ShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryDrawer } from './ShopCategoryDrawer';
import { ShopCategoryTree } from './ShopCategoryTree';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopCategoryList: React.FC<{
  admin: ShopCategories;
  categories: IShopCategory[];
}> = ({ admin, categories }) => {
  const { t } = useTranslation('shop');
  const [edit, setEdit] = useState<{
    category: IShopCategory | null;
    parentId: string | null;
    open: boolean;
    key: number;
  }>({ category: null, parentId: null, open: false, key: 0 });
  const open = (category: IShopCategory | null, parentId: string | null = null) =>
    setEdit(previous => ({ category, parentId, open: true, key: previous.key + 1 }));
  const move = async (id: string, direction: ShopMoveDirection) => {
    const result = await admin.move(id, direction);
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
  };

  return (
    <>
      <ShopSmartBar
        info={t('categories.count', { count: categories.length })}
        action={t('categories.add')}
        onAction={() => open(null)}
      />
      <AdminPanel flush={true}>
        {categories.length === 0 ? (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>{t('categories.emptyTitle')}</EmptyTitle>
              <EmptyDescription>{t('categories.emptyText')}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ShopCategoryTree
            categories={categories}
            actions={{
              disabled: admin.saving,
              onEdit: category => open(category),
              onAddChild: parent => open(null, parent.id),
              onMove: (id, direction) => void move(id, direction),
            }}
          />
        )}
      </AdminPanel>
      <ShopCategoryDrawer
        key={edit.key}
        admin={admin}
        category={edit.category}
        parentId={edit.parentId}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </>
  );
};
