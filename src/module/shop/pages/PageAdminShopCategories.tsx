import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopCategoryArea } from '../components/ShopCategoryArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/categories`: category tree. */
export const PageAdminShopCategories: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('categories.title'),
        description: t('categories.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopCategoryArea />
      </RoleGate>
    </RoutePage>
  );
};
