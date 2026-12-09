import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { ADMIN_WIDTH, AdminPage } from '../../admin/ui/AdminPage';
import { DocumentTemplateEditor } from '../components/DocumentTemplateEditor';
import { ADMIN_DOCUMENTS_ROUTE, DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente/vorlagen/<key>`: one document template in its editor page. */
export const PageAdminDocumentTemplate: React.FC = () => {
  const { key } = useParams({ strict: false }) as { key?: string };
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={false}
      classes={{ scroll: 'p-0 bg-background' }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: key ?? '',
        leading: (
          <Button asChild variant="ghost" size="icon-lg" aria-label="Zurück" title="Zurück" className="shrink-0">
            <Link to={ADMIN_DOCUMENTS_ROUTE}>
              <ChevronLeft className="size-5" />
            </Link>
          </Button>
        ),
      }}
    >
      <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage slot="admin-document-template" className="h-full min-h-0 overflow-hidden pb-0 pt-2 sm:pb-0 sm:pt-2 md:pb-0 md:pt-3">
          {key && <DocumentTemplateEditor key={key} templateKey={key} />}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
