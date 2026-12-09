import { AdminDetailDrawer, AdminKeyValue, AdminStatusBadge } from '@ui/admin-kit';
import { Play } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useCronRuns } from '../hooks/use-cron';
import { useCronRun } from '../hooks/use-cron-run';
import type { ICronJob } from '../types';
import { cronStatusKey, dateTime } from '../utils';
import { CronRuns } from './CronRuns';

/** Details of a job, its manual runs and "Run now" (asks to confirm the identity first). */
export const CronDrawer: React.FC<{
  job: ICronJob | null;
  onClose: () => void;
  onChanged: () => void;
}> = ({ job, onClose, onChanged }) => {
  const { t } = useTranslation('admin-cron');
  const runs = useCronRuns(job?.name ?? '');
  const { run, busy } = useCronRun(() => {
    runs.reload();
    onChanged();
  });
  const canRun = Boolean(job?.active) && job?.status !== 'running';
  const key = job ? cronStatusKey(job) : 'scheduled';

  return (
    <AdminDetailDrawer
      open={job !== null}
      onOpenChange={open => !open && onClose()}
      title={job?.name ?? ''}
      description={t('drawer.description')}
      loaded={job !== null}
      saveLabel={t('run.action')}
      dirty={canRun}
      busy={busy}
      onSave={() => {
        if (job) void run(job.name);
      }}
    >
      {job && (
        <div className="flex flex-col gap-4">
          <AdminKeyValue
            items={[
              {
                label: t('drawer.status'),
                value: (
                  <AdminStatusBadge
                    tone={key === 'running' ? 'info' : 'default'}
                    label={t(`status.${key}`)}
                  />
                ),
              },
              {
                label: t('drawer.expression'),
                value: <span className="font-mono text-caption">{job.expression}</span>,
              },
              { label: t('drawer.next'), value: job.nextRun ? dateTime(job.nextRun) : '–' },
            ]}
          />
          {!canRun && (
            <p className="flex items-center gap-2 text-caption text-muted-foreground">
              <Play className="size-3.5 shrink-0" aria-hidden />
              {t(job.active ? 'drawer.runningHint' : 'drawer.inactiveHint')}
            </p>
          )}
          <section className="flex flex-col gap-2">
            <h3 className="text-title font-bold">{t('runs.title')}</h3>
            <CronRuns runs={runs.data} loading={runs.loading} />
          </section>
        </div>
      )}
    </AdminDetailDrawer>
  );
};
