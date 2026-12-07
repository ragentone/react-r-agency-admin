import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL } from '../../admin/ui/AdminPage';
import { ShopFlowArea } from '../components/ShopFlowArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/flows`: automations (Flow Builder). */
export const PageAdminShopFlows: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width="100%"
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-white',
        title: t('flows.title'),
        description: t('flows.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopFlowArea />
      </RoleGate>
    </RoutePage>
  );
};
