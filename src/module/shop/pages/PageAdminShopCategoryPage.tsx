import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate,useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopLayoutArea } from '../components/ShopLayoutArea';
import { ADMIN_SHOP_CATEGORIES_ROUTE, SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/layout/<categoryId>`: blocks of one category page. */
export const PageAdminShopCategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('shop');
  const { categoryId } = useParams({ strict: false }) as { categoryId?: string };
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={t('home.categoryTitle')}
          description={t('home.categorySubtitle')}
          width="narrow"
          onBack={() => void navigate({ to: ADMIN_SHOP_CATEGORIES_ROUTE })}
        >
          {categoryId && <ShopLayoutArea key={categoryId} categoryId={categoryId} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
