import { AdminPanel } from '@ui/admin-kit';
import React from 'react';

import { useShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryList } from './ShopCategoryList';
import { ShopLoadState } from './ShopLoadState';

export const ShopCategoryArea: React.FC = () => {
  const admin = useShopCategories();
  return (
    <>
      {admin.categories ? (
        <ShopCategoryList admin={admin} categories={admin.categories} />
      ) : (
        <AdminPanel flush={true}>
          <ShopLoadState error={admin.error} onRetry={admin.retry} />
        </AdminPanel>
      )}
    </>
  );
};
