import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL } from '../../admin/ui/AdminPage';
import { ShopLibraryArea } from '../components/ShopLibraryArea';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/media`: Mediathek. */
export const PageAdminShopMedia: React.FC = () => {
  const { t } = useTranslation('shop');
  return (
    <RoutePage
      width={'100%'}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('library.title'),
        description: t('library.subtitle'),
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <ShopLibraryArea />
      </RoleGate>
    </RoutePage>
  );
};
