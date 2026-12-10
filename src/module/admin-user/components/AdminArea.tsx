import { useRoles } from '@core/auth/roles/use.roles.ts';
import { AdminPage, AdminTabsPage, type IAdminTabsPageTab } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useAdminRoleUpdate } from '../hooks';
import { AdminAdminsView } from './AdminAdminsView';
import { AdminRegistrationView } from './AdminRegistrationView';
import { AdminSelfView } from './AdminSelfView';
import { AdminUsersView } from './AdminUsersView';
import { AdminUserTablesView } from './AdminUserTablesView';

/** `/admin` (user management): tabs above one view. Pages: `AdminPagesArea` in the admin module. */
export const AdminArea: React.FC = () => {
  const { t } = useTranslation('admin-user');
  const { saving, update } = useAdminRoleUpdate();
  const { can } = useRoles();
  // Only the super administrator manages the admin accounts.
  const showAdmins = can('super:admin:user');
  const shared = { saving, onUpdate: update };
  const tabs: IAdminTabsPageTab[] = [
    {
      value: 'users',
      label: t('tabs.users'),
      panel: false,
      content: <AdminUsersView {...shared} />,
    },
    { value: 'self', label: t('tabs.self'), content: <AdminSelfView {...shared} /> },
    { value: 'registration', label: t('tabs.registration'), content: <AdminRegistrationView /> },
    { value: 'tables', label: t('tabs.tables'), content: <AdminUserTablesView /> },
    ...(showAdmins
      ? [
          {
            value: 'admins',
            label: t('tabs.admins'),
            panel: false,
            content: <AdminAdminsView {...shared} />,
          },
        ]
      : []),
  ];

  return (
    <AdminPage title={t('title')} description={t('subtitle')} width="base" slot="admin-user">
      <AdminTabsPage label={t('title')} fill={true} tabs={tabs} />
    </AdminPage>
  );
};
