import { useAdminAccess } from '@module/admin/hooks';
import { AdminButton, AdminPage, AdminTabsPage, type IAdminTabsPageTab } from '@ui/admin-kit';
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

  const tabs: IAdminTabsPageTab[] = [
    {
      value: 'installed',
      label: t('plugins.tabs.installed'),
      panel: false,
      content: (
        <PluginList
          loading={installed.loading}
          error={installed.error}
          plugins={installed.plugins}
          onRetry={() => void installed.reload()}
          onCreate={() => setCreateOpen(true)}
        />
      ),
    },
    {
      value: 'development',
      label: t('plugins.tabs.unknown'),
      count: unknown.plugins.length,
      content: (
        <PluginUnknownList
          loading={unknown.loading}
          error={unknown.error}
          plugins={unknown.plugins}
          busy={unknown.busy}
          onRetry={() => void unknown.reload()}
          onInstall={plugin => void adopt(plugin)}
          onRemove={setRemoveTarget}
        />
      ),
    },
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
      <AdminTabsPage
        label={t('plugins.title')}
        fill={true}
        value={tab}
        onValueChange={setTab}
        tabs={tabs}
      />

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
