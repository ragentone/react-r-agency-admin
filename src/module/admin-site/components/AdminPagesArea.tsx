import { AdminPage } from '@module/admin/ui/AdminPage';
import { AdminPanel } from '@module/admin/ui/AdminPanel';
import React from 'react';

import { AdminPagesView } from './AdminPagesView';

/** `/admin/pages`: dynamic pages (list, create, edit, delete) – separate from user management. */
export const AdminPagesArea: React.FC = () => (
  <AdminPage slot="admin-pages">
    <AdminPanel flush={true}>
      <AdminPagesView />
    </AdminPanel>
  </AdminPage>
);
