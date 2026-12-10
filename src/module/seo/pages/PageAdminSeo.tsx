import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SeoArea } from '../components/SeoArea';
import { SEO_ADMIN_ROLES } from '../const';

/** `/admin/seo`: meta data per path, site defaults, sitemap (own chunk). */
export const PageAdminSeo: React.FC = () => {
  const { t } = useTranslation('seo');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={SEO_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('subtitle')} width="base">
          <SeoArea />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
