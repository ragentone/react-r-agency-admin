import { AdminConfirm } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IPluginListItem } from '../types';

interface IPluginPurgeDrawerProps {
  plugin: IPluginListItem | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (plugin: IPluginListItem) => void | Promise<void>;
}

/** Confirmation before the stored data of an inactive plugin is deleted. The plugin itself stays. */
export const PluginPurgeDrawer: React.FC<IPluginPurgeDrawerProps> = ({
  plugin,
  onOpenChange,
  onConfirm,
}) => {
  const { t } = useTranslation('admin-plugins');
  return (
    <AdminConfirm
      open={plugin !== null}
      onOpenChange={onOpenChange}
      title={t('plugins.purge.title', { name: plugin?.name ?? '' })}
      description={t('plugins.purge.description')}
      confirmLabel={t('plugins.purge.confirm')}
      destructive
      onConfirm={() => (plugin ? onConfirm(plugin) : undefined)}
    />
  );
};
