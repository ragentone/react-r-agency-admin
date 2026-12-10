import { AdminPage, AdminPanel } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPagesView } from './AdminPagesView';

/** `/admin/pages`: dynamic pages (list, create, edit, delete) – separate from user management. */
export const AdminPagesArea: React.FC = () => {
  const { t } = useTranslation('admin-site');
  return (
    <AdminPage
      title={t('pagesArea.title')}
      description={t('pagesArea.subtitle')}
      width="base"
      slot="admin-pages"
    >
      <AdminPanel flush={true}>
        <AdminPagesView />
      </AdminPanel>
    </AdminPage>
  );
};
