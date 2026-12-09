import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '@module/admin/ui/AdminPage';
import { RoutePage } from '@router/components';
import { useParams } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { FlowBack } from '../components/FlowBack';
import { FlowEditor } from '../components/FlowEditor';
import { FLOW_ROLES } from '../const';

/** `/admin/flows/<flowId>` (or `new`): one flow in the editor. */
export const PageAdminFlow: React.FC = () => {
  const { t } = useTranslation('flow');
  const { flowId } = useParams({ strict: false }) as { flowId?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{ fullWidth: true, className: 'bg-background', title: t('edit'), leading: <FlowBack /> }}
    >
      <RoleGate roles={FLOW_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-flow">
          {flowId && <FlowEditor key={flowId} flowId={flowId} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
