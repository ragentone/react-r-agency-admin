import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, AdminPage } from '../../admin/ui/AdminPage';
import { ShopMailArea } from '../components/ShopMailArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/mails`: texts of the customer mails. */
export const PageAdminShopMails: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width="100%"
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-white',
        title: t('mails.title'),
        description: t('mails.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-shop-mails">
          <ShopMailArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
