import { adminPluginPath } from '@module/admin/const';
import { useNavigate } from '@tanstack/react-router';
import { AdminButton, AdminDataTable, AdminStatusBadge, type IAdminColumn } from '@ui/admin-kit';
import { Plus } from 'lucide-react';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { IPluginListItem, PluginStatus } from '../types';

const TONE: Record<PluginStatus, 'success' | 'warning' | 'info' | 'default'> = {
  active: 'success',
  installed: 'info',
  inactive: 'default',
  draft: 'warning',
};

interface IPluginListProps {
  loading: boolean;
  error: boolean;
  plugins: IPluginListItem[];
  onRetry: () => void;
  onCreate: () => void;
}

/** Installed plugins as a table (cards on phones). A row opens the plugin page. */
export const PluginList: React.FC<IPluginListProps> = ({
  loading,
  error,
  plugins,
  onRetry,
  onCreate,
}) => {
  const { t } = useTranslation('admin-plugins');
  const navigate = useNavigate();

  const columns = useMemo<IAdminColumn<IPluginListItem>[]>(
    () => [
      { id: 'name', header: t('plugins.table.name'), role: 'title', cell: plugin => plugin.name },
      {
        id: 'version',
        header: t('plugins.table.version'),
        role: 'meta',
        cell: plugin => plugin.version,
      },
      {
        id: 'development',
        header: t('plugins.table.development'),
        role: 'meta',
        hideBelow: 'lg',
        cell: plugin => (plugin.development ? t('plugins.status.inDevelopment') : '—'),
      },
      {
        id: 'status',
        header: t('plugins.table.status'),
        role: 'end',
        cell: plugin => (
          <AdminStatusBadge
            tone={TONE[plugin.status]}
            label={t(`plugins.status.${plugin.status}`)}
          />
        ),
      },
    ],
    [t]
  );

  const empty = !loading && !error && plugins.length === 0;
  return (
    <>
      <AdminDataTable
        rows={loading || error ? null : plugins}
        columns={columns}
        rowKey={plugin => plugin.pluginId}
        rowLabel={plugin => plugin.name}
        onOpen={plugin => void navigate({ to: adminPluginPath(plugin.pluginId) })}
        error={error ? t('plugins.error.title') : null}
        onRetry={onRetry}
        empty={{ title: t('plugins.empty.title'), text: t('plugins.empty.description') }}
      />
      {empty && (
        <div className="flex justify-center pt-4">
          <AdminButton onClick={onCreate} icon={<Plus className="size-4" />}>
            {t('plugins.empty.action')}
          </AdminButton>
        </div>
      )}
    </>
  );
};
