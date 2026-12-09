import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { ShopArea } from '../components/ShopArea';
import { ShopDashboard } from '../components/ShopDashboard';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop`: settings, tax rates, number ranges. */
export const PageAdminShop: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('title'),
        description: t('subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        {/* Same canvas padding as below; the settings bring the gap between both. */}
        <AdminPage className="min-h-0 pb-0 sm:pb-0 md:pb-0" slot="admin-shop-dashboard">
          <ShopDashboard />
        </AdminPage>
        <ShopArea />
      </RoleGate>
    </RoutePage>
  );
};
