import { Button } from '@ui/shad-cn/components/button.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { flattenCategories } from '../category.tree';
import type { IShopCategory, ShopMoveDirection } from '../category.types';
import type { ShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryDrawer } from './ShopCategoryDrawer';
import { ShopCategoryRow } from './ShopCategoryRow';

export const ShopCategoryList: React.FC<{
  admin: ShopCategories;
  categories: IShopCategory[];
}> = ({ admin, categories }) => {
  const { t } = useTranslation('shop');
  const [edit, setEdit] = useState<{
    category: IShopCategory | null;
    open: boolean;
    key: number;
  }>({ category: null, open: false, key: 0 });
  const open = (category: IShopCategory | null) =>
    setEdit(previous => ({ category, open: true, key: previous.key + 1 }));
  const move = async (id: string, direction: ShopMoveDirection) => {
    const result = await admin.move(id, direction);
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
  };

  return (
    <>
      {categories.length === 0 && (
        <Empty className="border-0">
          <EmptyHeader>
            <EmptyTitle>{t('categories.emptyTitle')}</EmptyTitle>
            <EmptyDescription>{t('categories.emptyText')}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {flattenCategories(categories).map(node => (
        <ShopCategoryRow
          key={node.category.id}
          node={node}
          disabled={admin.saving}
          onEdit={() => open(node.category)}
          onMove={direction => void move(node.category.id, direction)}
        />
      ))}
      <div className="p-4">
        <Button size="xl" fullWidth onClick={() => open(null)}>
          <Plus className="size-4" />
          {t('categories.add')}
        </Button>
      </div>
      <ShopCategoryDrawer
        key={edit.key}
        admin={admin}
        category={edit.category}
        open={edit.open}
        onOpenChange={next => setEdit(previous => ({ ...previous, open: next }))}
      />
    </>
  );
};
