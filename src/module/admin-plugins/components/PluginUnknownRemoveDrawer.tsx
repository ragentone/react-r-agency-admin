import { AdminConfirm } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IPluginUnknownItem } from '../types';

interface IPluginUnknownRemoveDrawerProps {
  plugin: IPluginUnknownItem | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (plugin: IPluginUnknownItem) => void | Promise<void>;
}

/** Confirmation before the files of an unknown plugin folder are deleted. Deletion is final. */
export const PluginUnknownRemoveDrawer: React.FC<IPluginUnknownRemoveDrawerProps> = ({
  plugin,
  onOpenChange,
  onConfirm,
}) => {
  const { t } = useTranslation('admin-plugins');
  return (
    <AdminConfirm
      open={plugin !== null}
      onOpenChange={onOpenChange}
      title={t('plugins.unknown.removeTitle', { name: plugin?.name ?? '' })}
      description={t('plugins.unknown.removeDescription')}
      confirmLabel={t('plugins.unknown.removeConfirm')}
      destructive
      onConfirm={() => (plugin ? onConfirm(plugin) : undefined)}
    />
  );
};
