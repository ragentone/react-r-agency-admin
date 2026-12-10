import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { FlowEditor } from '../components/FlowEditor';
import { FLOW_ROLES, FLOW_ROUTE } from '../const';

/** `/admin/flows/<flowId>` (or `new`): one flow in the editor. */
export const PageAdminFlow: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('flow');
  const { flowId } = useParams({ strict: false }) as { flowId?: string };
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={FLOW_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('edit')} width="base" onBack={() => void navigate({ to: FLOW_ROUTE })}>
          {flowId && <FlowEditor key={flowId} flowId={flowId} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
