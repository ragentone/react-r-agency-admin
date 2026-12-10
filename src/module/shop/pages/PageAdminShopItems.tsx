import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopItemArea } from '../components/ShopItemArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/items`: articles. */
export const PageAdminShopItems: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('items.title')} description={t('items.subtitle')} width="base">
          <ShopItemArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
