import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useParams } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopBackLink } from '../components/ShopBackLink';
import { ShopLayoutArea } from '../components/ShopLayoutArea';
import { ADMIN_SHOP_CATEGORIES_ROUTE, SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/layout/<categoryId>`: blocks of one category page. */
export const PageAdminShopCategoryPage: React.FC = () => {
  const { t } = useTranslation('shop');
  const { categoryId } = useParams({ strict: false }) as { categoryId?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('home.categoryTitle'),
        description: t('home.categorySubtitle'),
        leading: <ShopBackLink to={ADMIN_SHOP_CATEGORIES_ROUTE} />,
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        {categoryId && <ShopLayoutArea key={categoryId} categoryId={categoryId} />}
      </RoleGate>
    </RoutePage>
  );
};
