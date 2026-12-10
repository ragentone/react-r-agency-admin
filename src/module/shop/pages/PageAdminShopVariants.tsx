import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopVariantArea } from '../components/ShopVariantArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/variants`: property groups for variants. */
export const PageAdminShopVariants: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('variants.title')} description={t('variants.subtitle')} width="narrow">
          <ShopVariantArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
