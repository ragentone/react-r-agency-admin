import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { RoutePage } from '@router/components';
import { Link, useParams } from '@tanstack/react-router';
import { ADMIN_WIDTH } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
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
          <Button
            asChild
            variant="ghost"
            size="icon-lg"
            aria-label="Zurück"
            title="Zurück"
            className="shrink-0"
          >
            <Link to={ADMIN_DOCUMENTS_ROUTE}>
              <ChevronLeft className="size-5" />
            </Link>
          </Button>
        ),
      }}
    >
      <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <div
          data-slot="admin-document-template"
          className="mx-auto flex h-full min-h-0 w-full flex-col gap-4 overflow-hidden p-3 pt-2 pb-0 sm:p-4 sm:pt-2 sm:pb-0 md:gap-6 md:p-6 md:pt-3 md:pb-0"
        >
          {key && <DocumentTemplateEditor key={key} templateKey={key} />}
        </div>
      </RoleGate>
    </RoutePage>
  );
};
