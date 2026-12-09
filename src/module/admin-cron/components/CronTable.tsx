import { AdminDataTable, AdminStatusBadge, type IAdminColumn } from '@ui/admin-kit';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { ICronJob } from '../types';
import { cronStatusKey, dateTime, formatMs } from '../utils';

/** Jobs as table (cards on phones). `rows` is `null` while loading. */
export const CronTable: React.FC<{
  rows: ICronJob[] | null;
  error: string | null;
  onRetry: () => void;
  filtered: boolean;
  onOpen: (job: ICronJob) => void;
}> = ({ rows, error, onRetry, filtered, onOpen }) => {
  const { t } = useTranslation('admin-cron');

  const columns = useMemo<IAdminColumn<ICronJob>[]>(
    () => [
      { id: 'name', header: t('table.name'), role: 'title', cell: job => job.name },
      {
        id: 'expression',
        header: t('table.expression'),
        role: 'subtitle',
        cell: job => <span className="font-mono">{job.expression}</span>,
      },
      {
        id: 'status',
        header: t('table.status'),
        role: 'end',
        cell: job => {
          const key = cronStatusKey(job);
          return (
            <AdminStatusBadge
              tone={key === 'running' ? 'info' : 'default'}
              label={t(`status.${key}`)}
            />
          );
        },
      },
      {
        id: 'next',
        header: t('table.next'),
        role: 'meta',
        cell: job => (job.nextRun ? dateTime(job.nextRun) : t('noNextShort')),
      },
      {
        id: 'last',
        header: t('table.last'),
        hideBelow: 'lg',
        cell: job =>
          job.lastRun ? `${dateTime(job.lastRun.at)} · ${formatMs(job.lastRun.durationMs)}` : '–',
      },
    ],
    [t]
  );

  return (
    <AdminDataTable
      rows={rows}
      columns={columns}
      rowKey={job => job.name}
      rowLabel={job => job.name}
      onOpen={onOpen}
      error={error}
      onRetry={onRetry}
      empty={{
        title: t(filtered ? 'empty.filtered' : 'empty.title'),
        text: t(filtered ? 'empty.filteredText' : 'empty.text'),
      }}
    />
  );
};
