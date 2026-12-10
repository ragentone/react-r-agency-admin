import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopCheckoutArea } from '../components/ShopCheckoutArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/checkout`: payment kinds and shipping methods. */
export const PageAdminShopCheckout: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('checkout.title')} description={t('checkout.subtitle')} width="narrow">
          <ShopCheckoutArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
