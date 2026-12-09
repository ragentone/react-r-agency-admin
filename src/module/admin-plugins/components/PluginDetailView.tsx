import { AdminPanel, AdminTabsBar, type IAdminTab } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { isEnvPath } from '../env.format';
import { usePluginDetail } from '../hooks/use-plugin-detail';
import type { IPluginListItem } from '../types';
import { PluginConfigDrawer } from './PluginConfigDrawer';
import { PluginConfigFieldsTable } from './PluginConfigFieldsTable';
import { PluginDeployDrawer } from './PluginDeployDrawer';
import { PluginDetailActions } from './PluginDetailActions';
import { PluginDetailActivation } from './PluginDetailActivation';
import { PluginDetailFiles } from './PluginDetailFiles';
import { PluginDetailFrame } from './PluginDetailFrame';
import { PluginDetailInfo } from './PluginDetailInfo';
import { PluginDetailReleases } from './PluginDetailReleases';
import { PluginDetailScope } from './PluginDetailScope';
import { PluginEnvDialog } from './PluginEnvDialog';
import { PluginFileEditorDialog } from './PluginFileEditorDialog';
import { PluginManifestView } from './PluginManifestView';
import { PluginPurgeDrawer } from './PluginPurgeDrawer';
import { PluginRemoveDrawer } from './PluginRemoveDrawer';
import { PluginRepositoriesTree } from './PluginRepositoriesTree';

interface IPluginDetailViewProps {
  plugin: IPluginListItem;
  reload: () => void;
}

/**
 * The loaded plugin page: header with actions, then tabs. "General" is always there; configuration
 * fields and files are tabs of development plugins only.
 */
export const PluginDetailView: React.FC<IPluginDetailViewProps> = ({ plugin, reload }) => {
  const { t } = useTranslation('admin-plugins');
  const detail = usePluginDetail(plugin, reload);
  const [tab, setTab] = useState('general');
  const [deployOpen, setDeployOpen] = useState(false);
  const [editPath, setEditPath] = useState<string | null>(null);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [purgeOpen, setPurgeOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);

  const devTabs: IAdminTab[] = [
    { value: 'general', label: t('plugins.details.tabs.general') },
    { value: 'config', label: t('plugins.details.tabs.config') },
    { value: 'repositories', label: t('plugins.details.tabs.repositories') },
    { value: 'files', label: t('plugins.code.files') },
    { value: 'releases', label: t('plugins.releases.title') },
    { value: 'manifest', label: t('plugins.details.tabs.manifest') },
  ];

  return (
    <PluginDetailFrame
      name={plugin.name}
      pluginId={plugin.pluginId}
      actions={
        <PluginDetailActions
          plugin={plugin}
          detail={detail}
          onDeploy={() => setDeployOpen(true)}
          onRemove={() => setRemoveOpen(true)}
          onPurge={() => setPurgeOpen(true)}
          onConfig={() => setConfigOpen(true)}
        />
      }
    >
      <>
        <AdminPanel>
          <div className="flex flex-col gap-2 p-4">
            <PluginDetailActivation plugin={plugin} detail={detail} />
            <PluginDetailScope plugin={plugin} detail={detail} />
          </div>
        </AdminPanel>

        <Tabs
          value={plugin.development ? tab : 'general'}
          onValueChange={setTab}
          className="flex flex-col gap-4"
        >
          {plugin.development && <AdminTabsBar label={t('plugins.title')} tabs={devTabs} fill />}

          <AdminPanel flush={true}>
            <TabsContent value="general" className="mt-0">
              <PluginDetailInfo plugin={plugin} />
            </TabsContent>

            {plugin.development && (
              <TabsContent value="config" className="mt-0 px-4 py-6">
                <PluginConfigFieldsTable pluginId={plugin.pluginId} />
              </TabsContent>
            )}

            {plugin.development && (
              <TabsContent value="repositories" className="mt-0 px-4 py-6">
                <PluginRepositoriesTree pluginId={plugin.pluginId} />
              </TabsContent>
            )}

            {plugin.development && (
              <TabsContent value="manifest" className="mt-0 px-4 py-6">
                <PluginManifestView pluginId={plugin.pluginId} />
              </TabsContent>
            )}

            {plugin.development && (
              <TabsContent value="releases" className="mt-0 px-4 py-6">
                <PluginDetailReleases pluginId={plugin.pluginId} />
              </TabsContent>
            )}

            {plugin.development && (
              <TabsContent value="files" className="mt-0 px-4 py-6">
                <PluginDetailFiles pluginId={plugin.pluginId} onOpenFile={setEditPath} />
              </TabsContent>
            )}
          </AdminPanel>
        </Tabs>

        {plugin.development && (
          <>
            <PluginDeployDrawer
              open={deployOpen}
              plugin={plugin}
              busy={detail.busy}
              onOpenChange={setDeployOpen}
              onDeploy={async bump => {
                await detail.deploy(bump);
                setDeployOpen(false);
              }}
            />
            <PluginFileEditorDialog
              pluginId={plugin.pluginId}
              pluginName={plugin.name}
              path={editPath !== null && !isEnvPath(editPath) ? editPath : null}
              onClose={() => setEditPath(null)}
            />
            {editPath !== null && isEnvPath(editPath) && (
              <PluginEnvDialog
                key={editPath}
                pluginId={plugin.pluginId}
                pluginName={plugin.name}
                path={editPath}
                onClose={() => setEditPath(null)}
              />
            )}
          </>
        )}

        <PluginConfigDrawer open={configOpen} plugin={plugin} onOpenChange={setConfigOpen} />

        <PluginRemoveDrawer
          plugin={removeOpen ? plugin : null}
          busy={detail.removeBusy}
          onOpenChange={open => !open && setRemoveOpen(false)}
          onConfirm={(_, withData) => void detail.remove(withData)}
        />

        <PluginPurgeDrawer
          plugin={purgeOpen ? plugin : null}
          busy={detail.purgeBusy}
          onOpenChange={open => !open && setPurgeOpen(false)}
          onConfirm={() => void detail.purge().then(ok => ok && setPurgeOpen(false))}
        />
      </>
    </PluginDetailFrame>
  );
};
