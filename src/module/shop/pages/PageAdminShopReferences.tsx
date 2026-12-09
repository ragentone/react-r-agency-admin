import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopReferenceArea } from '../components/ShopReferenceArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/references`: reference projects. */
export const PageAdminShopReferences: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width={ADMIN_WIDTH.narrow}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('references.title'),
        description: t('references.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopReferenceArea />
      </RoleGate>
    </RoutePage>
  );
};
