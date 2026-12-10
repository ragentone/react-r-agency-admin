import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopArea } from '../components/ShopArea';
import { ShopDashboard } from '../components/ShopDashboard';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop`: settings, tax rates, number ranges. */
export const PageAdminShop: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="narrow">
          {/* Same canvas padding as below; the settings bring the gap between both. */}
          <ShopDashboard />
          <ShopArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
