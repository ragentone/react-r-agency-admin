import { AdminDetailDrawer, AdminSearchSelect } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IPluginListItem } from '../types';
import { bumpVersion, type PluginBump } from '../version';

const BUMPS: PluginBump[] = ['patch', 'minor', 'major'];

interface IPluginDeployDrawerProps {
  open: boolean;
  plugin: IPluginListItem;
  busy: boolean;
  onOpenChange: (open: boolean) => void;
  onDeploy: (bump: PluginBump) => void | Promise<void>;
}

/** Choose patch, minor or major and deploy the development project. */
export const PluginDeployDrawer: React.FC<IPluginDeployDrawerProps> = ({
  open,
  plugin,
  busy,
  onOpenChange,
  onDeploy,
}) => {
  const { t } = useTranslation('admin-plugins');
  const [bump, setBump] = useState<PluginBump>('minor');

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={next => !busy && onOpenChange(next)}
      title={t('plugins.deploy.dialogTitle', { name: plugin.name })}
      description={t('plugins.deploy.dialogDescription', { version: plugin.version })}
      loaded={true}
      onSave={() => onDeploy(bump)}
      dirty={true}
      busy={busy}
      saveLabel={busy ? t('plugins.deploy.busy') : t('plugins.deploy.start')}
    >
      <div className="flex flex-col gap-2 px-4 py-4">
        <span className="text-caption font-medium">{t('plugins.deploy.versionLabel')}</span>
        <AdminSearchSelect
          value={bump}
          onChange={value => setBump(value as PluginBump)}
          aria-label={t('plugins.deploy.versionLabel')}
          options={BUMPS.map(item => ({
            value: item,
            label: `${t(`plugins.deploy.bump.${item}`)} · ${bumpVersion(plugin.version, item)}`,
          }))}
        />
      </div>
    </AdminDetailDrawer>
  );
};
