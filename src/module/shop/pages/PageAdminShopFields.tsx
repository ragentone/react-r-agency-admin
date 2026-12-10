import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopFieldArea } from '../components/ShopFieldArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/fields`: custom field sets. */
export const PageAdminShopFields: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('fields.title')} description={t('fields.subtitle')} width="narrow">
          <ShopFieldArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
