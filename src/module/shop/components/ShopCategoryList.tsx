import { useNavigate } from '@tanstack/react-router';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopCategory } from '../category.types';
import { adminShopCategoryPagePath } from '../const';
import type { ShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryDrawer } from './ShopCategoryDrawer';
import { ShopCategoryTree } from './ShopCategoryTree';
import { ShopSmartBar } from './ShopSmartBar';

export const ShopCategoryList: React.FC<{
  admin: ShopCategories;
  categories: IShopCategory[];
}> = ({ admin, categories }) => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();
  const [edit, setEdit] = useState<{
    category: IShopCategory | null;
    parentId: string | null;
    open: boolean;
    key: number;
  }>({ category: null, parentId: null, open: false, key: 0 });
  const open = (category: IShopCategory | null, parentId: string | null = null) =>
    setEdit(previous => ({ category, parentId, open: true, key: previous.key + 1 }));
  const report = async (request: Promise<{ ok: boolean; error?: string | null }>) => {
    const result = await request;
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
  };

  return (
    <>
      <ShopSmartBar
        search={true}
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
              onDesign: category => void navigate({ to: adminShopCategoryPagePath(category.id) }),
              onMove: (id, direction) => void report(admin.move(id, direction)),
              onPlace: (id, drop) => void report(admin.place(id, drop)),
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
