import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopRequestArea } from '../components/ShopRequestArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/requests`: inbox of requests for an offer. */
export const PageAdminShopRequests: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{ title: t('requests.title'), description: t('requests.subtitle') }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopRequestArea />
      </RoleGate>
    </RoutePage>
  );
};
