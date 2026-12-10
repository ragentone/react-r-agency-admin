import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate,useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ShopChannelEditor } from '../components/ShopChannelEditor';
import { ADMIN_SHOP_CHANNELS_ROUTE, SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/channels/<channelId>`: one sales channel with its sections. */
export const PageAdminShopChannelPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('shop');
  const { channelId } = useParams({ strict: false }) as { channelId?: string };
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={t('channels.edit')}
          width="base"
          onBack={() => void navigate({ to: ADMIN_SHOP_CHANNELS_ROUTE })}
        >
          {channelId && <ShopChannelEditor key={channelId} channelId={channelId} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
