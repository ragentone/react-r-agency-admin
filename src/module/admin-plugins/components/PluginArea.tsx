import { useAdminAccess } from '@module/admin/hooks';
import { AdminButton, AdminPage, AdminPanel, AdminTabsBar, type IAdminTab } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import { Plus, Upload } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { usePluginList } from '../hooks/use-plugin-list';
import { usePluginUnknown } from '../hooks/use-plugin-unknown';
import type { IPluginUnknownItem } from '../types';
import { PluginCreateDrawer } from './PluginCreateDrawer';
import { PluginList } from './PluginList';
import { PluginUnknownList } from './PluginUnknownList';
import { PluginUnknownRemoveDrawer } from './PluginUnknownRemoveDrawer';
import { PluginUploadDrawer } from './PluginUploadDrawer';

/** `/admin/plugins`: installed plugins, folders without registry entry (tab "Development"), creating and uploading. */
export const PluginArea: React.FC = () => {
  const { t } = useTranslation('admin-plugins');
  const admin = useAdminAccess();
  const installed = usePluginList();
  const unknown = usePluginUnknown(() => void installed.reload());
  const [tab, setTab] = useState('installed');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<IPluginUnknownItem | null>(null);

  const failure = (code?: string | null) =>
    t(`plugins.unknown.errors.${code ?? 'unknown'}`, { defaultValue: t('plugins.unknown.failed') });

  const adopt = async (plugin: IPluginUnknownItem) => {
    const result = await unknown.adopt(plugin.pluginId);
    if (result.success) toast.success(t('plugins.unknown.installed', { id: plugin.pluginId }));
    else toast.error(failure(result.error));
  };

  const confirmRemove = async (plugin: IPluginUnknownItem) => {
    const result = await unknown.remove(plugin.pluginId);
    if (result.success) {
      toast.success(t('plugins.unknown.removed', { id: plugin.pluginId }));
      setRemoveTarget(null);
    } else {
      toast.error(failure(result.error));
    }
  };

  const tabs: IAdminTab[] = [
    { value: 'installed', label: t('plugins.tabs.installed') },
    { value: 'development', label: t('plugins.tabs.unknown'), count: unknown.plugins.length },
  ];

  return (
    <AdminPage
      title={t('plugins.title')}
      description={t('plugins.subtitle')}
      width="base"
      slot="admin-plugins"
      // Buttons only for admins: the dialogs they open live in this area that non-admins never see.
      actions={
        admin ? (
          <>
            <AdminButton
              variant="outline"
              size="icon-lg"
              aria-label={t('plugins.actions.upload')}
              onClick={() => setUploadOpen(true)}
              icon={<Upload className="size-5" />}
            />
            <AdminButton
              size="icon-lg"
              aria-label={t('plugins.actions.create')}
              onClick={() => setCreateOpen(true)}
              icon={<Plus className="size-5" />}
            />
          </>
        ) : undefined
      }
    >
      <Tabs value={tab} onValueChange={setTab} className="flex flex-col gap-4">
        <AdminTabsBar label={t('plugins.title')} tabs={tabs} fill />
        <TabsContent value="installed" className="mt-0">
          <PluginList
            loading={installed.loading}
            error={installed.error}
            plugins={installed.plugins}
            onRetry={() => void installed.reload()}
            onCreate={() => setCreateOpen(true)}
          />
        </TabsContent>
        <TabsContent value="development" className="mt-0">
          <AdminPanel flush>
            <PluginUnknownList
              loading={unknown.loading}
              error={unknown.error}
              plugins={unknown.plugins}
              busy={unknown.busy}
              onRetry={() => void unknown.reload()}
              onInstall={plugin => void adopt(plugin)}
              onRemove={setRemoveTarget}
            />
          </AdminPanel>
        </TabsContent>
      </Tabs>

      <PluginCreateDrawer
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={pluginId => {
          toast.success(t('plugins.create.success', { id: pluginId }));
          void unknown.reload();
          setTab('development');
        }}
      />
      <PluginUploadDrawer
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onUploaded={() => void installed.reload()}
      />
      <PluginUnknownRemoveDrawer
        plugin={removeTarget}
        onOpenChange={open => !open && setRemoveTarget(null)}
        onConfirm={async plugin => {
          await confirmRemove(plugin);
        }}
      />
    </AdminPage>
  );
};
