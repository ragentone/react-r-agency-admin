import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useParams } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { ShopFlowEditor } from '../components/ShopFlowEditor';
import { SHOP_ADMIN_ROLES } from '../const';

/** `/admin/shop/flows/<flowId>` (or `new`): one flow in the editor. */
export const PageAdminShopFlow: React.FC = () => {
  const { t } = useTranslation('shop');
  const { flowId } = useParams({ strict: false }) as { flowId?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{ title: t('flows.edit') }}
    >
      <RoleGate roles={SHOP_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        {flowId && <ShopFlowEditor key={flowId} flowId={flowId} />}
      </RoleGate>
    </RoutePage>
  );
};
