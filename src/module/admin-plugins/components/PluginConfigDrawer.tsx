import { AdminButton, AdminDetailDrawer } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { usePluginConfig } from '../hooks/use-plugin-config';
import type { IPluginListItem } from '../types';
import { PluginConfigBody } from './PluginConfigBody';

interface IPluginConfigDrawerProps {
  open: boolean;
  plugin: IPluginListItem;
  onOpenChange: (open: boolean) => void;
}

/** Drawer with the configuration form of one plugin. Loads the schema when it opens. */
export const PluginConfigDrawer: React.FC<IPluginConfigDrawerProps> = ({
  open,
  plugin,
  onOpenChange,
}) => {
  const { t } = useTranslation('admin-plugins');
  const config = usePluginConfig(plugin.pluginId, open);

  const submit = async () => {
    if (!config.dirty) return;
    if (await config.save()) {
      toast.success(t('plugins.config.saved', { name: plugin.name }));
    }
  };

  const close = (next: boolean) => {
    if (config.saving) return;
    onOpenChange(next);
  };

  return (
    <AdminDetailDrawer
      open={open}
      onOpenChange={close}
      title={t('plugins.config.title', { name: plugin.name })}
      description={t('plugins.config.description')}
      loaded={true}
      onSave={submit}
      dirty={config.dirty}
      valid={!config.loading && config.loadError === null}
      busy={config.saving}
      saveLabel={config.saving ? t('plugins.config.busy') : t('plugins.config.save')}
      secondaryAction={
        <AdminButton
          type="button"
          variant="outline"
          size="lg"
          disabled={config.loading || config.saving || config.fields.length === 0}
          onClick={config.resetAll}
        >
          {t('plugins.config.resetAll')}
        </AdminButton>
      }
    >
      <PluginConfigBody config={config} />
    </AdminDetailDrawer>
  );
};
