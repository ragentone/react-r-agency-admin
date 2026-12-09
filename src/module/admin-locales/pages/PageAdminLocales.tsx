import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React from 'react';

import { LocaleArea } from '../components/LocaleArea';
import { LOCALES_ADMIN_ROLES } from '../const';

/** `/admin/locales`: languages of the platform and the time zone. */
export const PageAdminLocales: React.FC = () => (
  <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
    <RoleGate roles={LOCALES_ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <LocaleArea />
    </RoleGate>
  </RoutePage>
);
