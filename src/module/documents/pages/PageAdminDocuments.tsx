import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';

import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { DocumentsArea, type DocumentsTab } from '../components/DocumentsArea';
import { DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente`: Dokumente und Vorlagen, gleicher Aufbau wie der Mailer. */
export const PageAdminDocuments: React.FC<{ initialTab?: DocumentsTab }> = ({ initialTab }) => (
  <RoutePage
    width={ADMIN_WIDTH.base}
    scrollable={true}
    classes={{ scroll: ADMIN_SCROLL }}
    header={{ fullWidth: true, className: 'bg-white', title: 'Dokumente', description: 'Festgeschriebene Dokumente und Vorlagen' }}
  >
    <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <AdminPage slot="admin-documents">
        <DocumentsArea initialTab={initialTab} />
      </AdminPage>
    </RoleGate>
  </RoutePage>
);
