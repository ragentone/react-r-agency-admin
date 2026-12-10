import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SeoRouteEditor } from '../components/SeoRouteEditor';
import { ADMIN_SEO_ROUTE, SEO_ADMIN_ROLES } from '../const';

/** `/admin/seo/new` and `/admin/seo/:routeId`: create / edit one entry (replaces the drawer). */
export const PageAdminSeoRoute: React.FC = () => {
  const { t } = useTranslation('seo');
  const navigate = useNavigate();
  const { routeId } = useParams({ strict: false }) as { routeId?: string };
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SEO_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={routeId ? t('form.editTitle') : t('form.createTitle')}
          width="base"
          onBack={() => void navigate({ to: ADMIN_SEO_ROUTE })}
        >
          <SeoRouteEditor routeId={routeId} />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
