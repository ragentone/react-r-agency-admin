import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { CorePage } from '@core/page/CorePage.tsx';
import { useParams, useRouter } from '@tanstack/react-router';
import React from 'react';

import { AdminNoAccess } from '../../admin/components/AdminNoAccess';
import { DocumentTemplateEditor } from '../components/DocumentTemplateEditor';
import { ADMIN_DOCUMENTS_ROUTE, DOCUMENTS_ADMIN_ROLES } from '../const';

/** `/admin/dokumente/vorlagen/<key>`: one document template in its editor page. */
export const PageAdminDocumentTemplate: React.FC = () => {
  const router = useRouter();
  const { key } = useParams({ strict: false }) as { key?: string };
  return (
    <CorePage
      flush={true}
      width="base"
      title={key ?? ''}
      onBack={() => void router.navigate({ to: ADMIN_DOCUMENTS_ROUTE })}
      className="h-full"
    >
      <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <div
          data-slot="admin-document-template"
          className="mx-auto flex h-full min-h-0 w-full flex-col gap-4 overflow-hidden p-3 pt-2 pb-0 sm:p-4 sm:pt-2 sm:pb-0 md:gap-6 md:p-6 md:pt-3 md:pb-0"
        >
          {key && <DocumentTemplateEditor key={key} templateKey={key} />}
        </div>
      </RoleGate>
    </CorePage>
  );
};
