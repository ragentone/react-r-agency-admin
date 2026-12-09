import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useParams } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { ShopBackLink } from '../components/ShopBackLink';
import { ShopChannelEditor } from '../components/ShopChannelEditor';
import { ADMIN_SHOP_CHANNELS_ROUTE, SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/channels/<channelId>`: one sales channel with its sections. */
export const PageAdminShopChannelPage: React.FC = () => {
  const { t } = useTranslation('shop');
  const { channelId } = useParams({ strict: false }) as { channelId?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('channels.edit'),
        leading: <ShopBackLink to={ADMIN_SHOP_CHANNELS_ROUTE} />,
      }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-shop-channel">
          {channelId && <ShopChannelEditor key={channelId} channelId={channelId} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
