import { AdminButton, AdminPage, AdminTabsBar } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { KitActionsDemo } from './KitActionsDemo';
import { KitDisplayDemo } from './KitDisplayDemo';
import { KitFieldsDemo } from './KitFieldsDemo';
import { KitFormExtraDemo } from './KitFormExtraDemo';
import { KitListDemo } from './KitListDemo';
import { KitPageDemo } from './KitPageDemo';

/** Tabs: fields and buttons, list with detail drawer, display blocks. */
export const KitPreviewArea: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  return (
    <AdminPage
      slot="admin-kit"
      title={t('title')}
      description={t('subtitle')}
      width={'base'}
      align={'left'}
      footerAlign={'left'}
      footer={
        <>
          <AdminButton variant="outline">{t('fields.secondary')}</AdminButton>
          <AdminButton>{t('fields.primary')}</AdminButton>
        </>
      }
    >
      <Tabs defaultValue="fields" className="flex flex-col gap-4">
        <AdminTabsBar
          label={t('title')}
          tabs={[
            { value: 'fields', label: t('tabs.fields') },
            { value: 'list', label: t('tabs.list') },
            { value: 'actions', label: t('tabs.actions') },
            { value: 'page', label: t('tabs.page') },
            { value: 'display', label: t('tabs.display') },
          ]}
        />
        <TabsContent value="fields" className="mt-0">
          <KitFieldsDemo />
          <div className="mt-4 md:mt-6">
            <KitFormExtraDemo />
          </div>
        </TabsContent>
        <TabsContent value="list" className="mt-0">
          <KitListDemo />
        </TabsContent>
        <TabsContent value="actions" className="mt-0">
          <KitActionsDemo />
        </TabsContent>
        <TabsContent value="page" className="mt-0">
          <KitPageDemo />
        </TabsContent>
        <TabsContent value="display" className="mt-0">
          <KitDisplayDemo />
        </TabsContent>
      </Tabs>
    </AdminPage>
  );
};
