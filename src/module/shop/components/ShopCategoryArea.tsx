import React from 'react';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryList } from './ShopCategoryList';
import { ShopLoadState } from './ShopLoadState';

export const ShopCategoryArea: React.FC = () => {
  const admin = useShopCategories();
  return (
    <AdminPage slot="admin-shop-categories">
      <AdminPanel flush={true}>
        {admin.categories ? (
          <ShopCategoryList admin={admin} categories={admin.categories} />
        ) : (
          <ShopLoadState error={admin.error} onRetry={admin.retry} />
        )}
      </AdminPanel>
    </AdminPage>
  );
};
