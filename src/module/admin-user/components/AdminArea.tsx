import { useRoles } from '@core/auth/roles/use.roles.ts';
import { AdminPage, AdminPanel, AdminTabsBar, type IAdminTab } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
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
  const tabs: IAdminTab[] = [
    { value: 'users', label: t('tabs.users') },
    { value: 'self', label: t('tabs.self') },
    { value: 'registration', label: t('tabs.registration') },
    { value: 'tables', label: t('tabs.tables') },
    ...(showAdmins ? [{ value: 'admins', label: t('tabs.admins') }] : []),
  ];

  return (
    <AdminPage title={t('title')} description={t('subtitle')} width="base" slot="admin-user">
      <Tabs defaultValue="users" className="flex flex-col gap-4">
        <AdminTabsBar tabs={tabs} label={t('title')} fill />
        <TabsContent value="users" className="mt-0">
          <AdminUsersView {...shared} />
        </TabsContent>
        <TabsContent value="self" className="mt-0">
          <AdminPanel flush>
            <AdminSelfView {...shared} />
          </AdminPanel>
        </TabsContent>
        <TabsContent value="registration" className="mt-0">
          <AdminPanel flush>
            <AdminRegistrationView />
          </AdminPanel>
        </TabsContent>
        <TabsContent value="tables" className="mt-0">
          <AdminPanel flush>
            <AdminUserTablesView />
          </AdminPanel>
        </TabsContent>
        {showAdmins && (
          <TabsContent value="admins" className="mt-0">
            <AdminAdminsView {...shared} />
          </TabsContent>
        )}
      </Tabs>
    </AdminPage>
  );
};
