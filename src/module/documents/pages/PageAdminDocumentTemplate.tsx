import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';

import { ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { DocumentTemplateEditor } from '../components/DocumentTemplateEditor';
import { ADMIN_DOCUMENT_TEMPLATES_ROUTE, DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente/vorlagen/<key>`: one document template in its editor page. */
export const PageAdminDocumentTemplate: React.FC = () => {
  const { key = '' } = useParams({ strict: false }) as { key?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={false}
      classes={{ scroll: 'p-0 bg-background' }}
      header={{
        fullWidth: true,
        className: 'bg-white',
        title: key,
        leading: (
          <Button asChild variant="ghost" size="icon-lg" aria-label="Zurück" title="Zurück" className="shrink-0">
            <Link to={ADMIN_DOCUMENT_TEMPLATES_ROUTE}>
              <ChevronLeft className="size-5" />
            </Link>
          </Button>
        ),
      }}
    >
      <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-document-template" className="gap-0 p-0 sm:p-0 md:p-0 pb-0">
          {key && <DocumentTemplateEditor key={key} templateKey={key} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
