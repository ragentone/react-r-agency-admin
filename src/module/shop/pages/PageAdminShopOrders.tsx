import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL } from '../../admin/ui/AdminPage';
import { ShopOrderArea } from '../components/ShopOrderArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/orders`: accepted offers, status and payment. */
export const PageAdminShopOrders: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width="100%"
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('orders.title'),
        description: t('orders.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopOrderArea />
      </RoleGate>
    </RoutePage>
  );
};
