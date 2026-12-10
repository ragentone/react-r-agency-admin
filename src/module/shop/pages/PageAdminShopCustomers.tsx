import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopCustomerArea } from '../components/ShopCustomerArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/customers`: customers of the shop, their requests. */
export const PageAdminShopCustomers: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('customers.title')} description={t('customers.subtitle')} width="full">
          <ShopCustomerArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
