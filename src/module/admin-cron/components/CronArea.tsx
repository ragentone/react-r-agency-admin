import { AdminPage, AdminToolbar } from '@ui/admin-kit';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useCronJobs } from '../hooks/use-cron';
import type { CronFilter, ICronJob } from '../types';
import { filterJobs } from '../utils';
import { CronDrawer } from './CronDrawer';
import { CronTable } from './CronTable';

const FILTERS: CronFilter[] = ['all', 'active', 'inactive'];

/** Composes the cron page: search + filter, job table, detail drawer. */
export const CronArea: React.FC = () => {
  const { t } = useTranslation('admin-cron');
  const { data, error, reload } = useCronJobs();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<CronFilter>('all');
  const [openName, setOpenName] = useState<string | null>(null);

  const rows = useMemo(
    () => (data ? filterJobs(data, filter, query) : null),
    [data, filter, query]
  );
  // Keep the drawer in sync with the polled list (status / next run).
  const open: ICronJob | null = data?.find(job => job.name === openName) ?? null;
  const tabs = FILTERS.map(value => ({ value, label: t(`filter.${value}`) }));

  return (
    <AdminPage title={t('title')} description={t('subtitle')} width="base">
      <AdminToolbar
        query={query}
        onQuery={setQuery}
        searchPlaceholder={t('search')}
        filter={{
          tabs,
          value: filter,
          onChange: value => setFilter(value as CronFilter),
          label: t('filter.label'),
        }}
      />
      <CronTable
        rows={rows}
        error={error && !data ? t('error.load') : null}
        onRetry={() => void reload()}
        filtered={query !== '' || filter !== 'all'}
        onOpen={job => setOpenName(job.name)}
      />
      <CronDrawer job={open} onClose={() => setOpenName(null)} onChanged={() => void reload()} />
    </AdminPage>
  );
};
