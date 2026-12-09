import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { LocaleArea } from '../components/LocaleArea';
import { LOCALES_ADMIN_ROLES } from '../const';

/** `/admin/locales`: languages of the platform and the time zone. */
export const PageAdminLocales: React.FC = () => {
  const { t } = useTranslation('admin-locales');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('title'),
        description: t('subtitle'),
      }}
    >
      <RoleGate roles={LOCALES_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <LocaleArea />
      </RoleGate>
    </RoutePage>
  );
};
