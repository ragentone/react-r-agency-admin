import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { DocumentsList } from './DocumentsList';
import { DocumentTemplates } from './DocumentTemplates';

export type DocumentsTab = 'documents' | 'templates';

/** Zentrale Dokumente-Verwaltung: Tabs „Dokumente“ und „Vorlagen“, wie der Mailer. */
export const DocumentsArea: React.FC<{ initialTab?: DocumentsTab }> = ({
  initialTab = 'documents',
}) => {
  const [tab, setTab] = useState<DocumentsTab>(initialTab);
  return (
    <Tabs value={tab} onValueChange={value => setTab(value as DocumentsTab)}>
      <div className="sticky top-0 z-10 bg-background">
        <AdminTabsBar
          label="Dokumente"
          fill
          tabs={[
            { value: 'documents', label: 'Dokumente' },
            { value: 'templates', label: 'Vorlagen' },
          ]}
        />
      </div>
      <TabsContent value="documents" className="mt-4">
        <DocumentsList />
      </TabsContent>
      <TabsContent value="templates" className="mt-4">
        <DocumentTemplates />
      </TabsContent>
    </Tabs>
  );
};
