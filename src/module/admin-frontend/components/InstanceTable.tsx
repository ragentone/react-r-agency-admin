import { AdminDataTable, AdminStatusBadge, type IAdminColumn } from '@ui/admin-kit';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { IAdminBrand } from '../api';

/** Overview of the instances: name, domain, subtitle and status. A row opens the details. */
export const InstanceTable: React.FC<{
  instances: IAdminBrand[] | null;
  error: string | null;
  onRetry: () => void;
  onOpen: (key: string) => void;
}> = ({ instances, error, onRetry, onOpen }) => {
  const { t } = useTranslation('admin-frontend');

  const columns = useMemo<IAdminColumn<IAdminBrand>[]>(
    () => [
      {
        id: 'name',
        header: t('column.name'),
        cell: instance => (
          <span className="flex items-center gap-3">
            {instance.logoUrl ? (
              <img
                src={instance.logoUrl}
                alt=""
                className="size-8 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-caption font-semibold text-muted-foreground">
                {instance.name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <span className="truncate font-medium">{instance.name}</span>
          </span>
        ),
      },
      {
        id: 'domain',
        header: t('column.domain'),
        cell: instance => <span className="font-mono text-muted-foreground">{instance.key}</span>,
      },
      {
        id: 'title',
        header: t('column.title'),
        hideBelow: 'lg',
        cell: instance => instance.title || '—',
      },
      {
        id: 'status',
        header: t('column.status'),
        cell: instance =>
          instance.active && instance.maintenance ? (
            <AdminStatusBadge tone="warning" label={t('maintenance.badge')} />
          ) : (
            <AdminStatusBadge
              tone={instance.active ? 'success' : 'default'}
              label={t(instance.active ? 'instance.on' : 'instance.off')}
            />
          ),
      },
    ],
    [t]
  );

  return (
    <AdminDataTable
      rows={error ? null : instances}
      columns={columns}
      rowKey={instance => instance.key}
      rowLabel={instance => instance.name}
      onOpen={instance => onOpen(instance.key)}
      error={error}
      onRetry={onRetry}
      empty={{
        title: t('instance.emptyTitle'),
        text: t('instance.emptyText'),
      }}
    />
  );
};
