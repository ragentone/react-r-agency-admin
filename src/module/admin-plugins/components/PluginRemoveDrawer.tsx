import { AdminCheckBox, AdminDetailDrawer } from '@ui/admin-kit';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IPluginListItem } from '../types';

interface IPluginRemoveDrawerProps {
  plugin: IPluginListItem | null;
  busy: boolean;
  onOpenChange: (open: boolean) => void;
  /** `withData`: also delete the stored data of the plugin. */
  onConfirm: (plugin: IPluginListItem, withData: boolean) => void;
}

/** Confirmation before a plugin is deleted. Deletion is final, so it is always asked for. */
export const PluginRemoveDrawer: React.FC<IPluginRemoveDrawerProps> = ({
  plugin,
  busy,
  onOpenChange,
  onConfirm,
}) => {
  const { t } = useTranslation('admin-plugins');
  const [withData, setWithData] = useState(false);

  useEffect(() => setWithData(false), [plugin?.pluginId]);

  return (
    <AdminDetailDrawer
      narrow
      open={plugin !== null}
      onOpenChange={onOpenChange}
      title={t('plugins.remove.title', { name: plugin?.name ?? '' })}
      description={t('plugins.remove.description')}
      loaded={true}
      onSave={() => {
        if (plugin) onConfirm(plugin, withData);
      }}
      dirty={plugin !== null}
      destructive
      busy={busy}
      saveLabel={busy ? t('plugins.remove.busy') : t('plugins.remove.confirm')}
    >
      <div className="flex flex-col gap-2">
        <div className="rounded-2xl border border-border/50 px-4">
          <AdminCheckBox
            checked={withData}
            disabled={busy}
            onChange={setWithData}
            label={t('plugins.remove.withData')}
          />
        </div>
      </div>
    </AdminDetailDrawer>
  );
};
