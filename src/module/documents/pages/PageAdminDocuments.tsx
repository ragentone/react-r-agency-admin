import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';

import { DocumentTemplates } from '../components/DocumentTemplates';
import { DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente`: Vorlagen der Dokumenttypen. Dokumente werden nicht gespeichert, nur verwaltet und gerendert. */
export const PageAdminDocuments: React.FC = () => (
  <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
    <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
      <AdminPage title={'Dokumente'} description={'Vorlagen der Dokumenttypen'} width="base">
        <DocumentTemplates />
      </AdminPage>
    </RoleGate>
  </RoutePage>
);
