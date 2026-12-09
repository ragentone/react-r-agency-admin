import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';

import { ADMIN_SCROLL, ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { DocumentTemplates } from '../components/DocumentTemplates';
import { DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente`: Vorlagen der Dokumenttypen. Dokumente werden nicht gespeichert, nur verwaltet und gerendert. */
export const PageAdminDocuments: React.FC = () => (
  <RoutePage
    width={ADMIN_WIDTH.base}
    scrollable={true}
    classes={{ scroll: ADMIN_SCROLL }}
    header={{ fullWidth: true, className: 'bg-background', title: 'Dokumente', description: 'Vorlagen der Dokumenttypen' }}
  >
    <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <AdminPage slot="admin-documents">
        <DocumentTemplates />
      </AdminPage>
    </RoleGate>
  </RoutePage>
);
