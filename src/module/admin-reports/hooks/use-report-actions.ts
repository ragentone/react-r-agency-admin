import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminReportsApi } from '../api';
import type { IReport, IReportPause, ReportStatus } from '../types';

const DAY_MS = 86_400_000;

/** Decide a report, pause or release the reported user. `onChanged` gets the new state. */
export const useReportActions = (onChanged: (report: IReport) => void) => {
  const { t } = useTranslation('admin-reports');
  const [busy, setBusy] = useState<string | null>(null);

  const decide = useCallback(
    async (report: IReport, status: ReportStatus) => {
      setBusy(status);
      const result = await AdminReportsApi.decide(report.id, status);
      setBusy(null);
      if (!result.success || !result.report) {
        toast.error(t('failed'));
        return;
      }
      onChanged(result.report);
      toast.success(t(`decide.toast.${status}`));
    },
    [onChanged, t]
  );

  const setPause = (report: IReport, pause: IReportPause | null) => {
    if (report.target) onChanged({ ...report, target: { ...report.target, pause } });
  };

  /** `days: null` = open end. */
  const pause = async (report: IReport, days: number | null) => {
    if (!report.target) return;
    setBusy('pause');
    const until = days ? new Date(Date.now() + days * DAY_MS).toISOString() : null;
    const result = await AdminReportsApi.pause(report.target.id, until);
    setBusy(null);
    if (!result.success) {
      toast.error(t('failed'));
      return;
    }
    setPause(report, result.pause ?? null);
    toast.success(t('pause.toast.on'));
  };

  const release = async (report: IReport) => {
    if (!report.target) return;
    setBusy('release');
    const result = await AdminReportsApi.release(report.target.id);
    setBusy(null);
    if (!result.success) {
      toast.error(t('failed'));
      return;
    }
    setPause(report, null);
    toast.success(t('pause.toast.off'));
  };

  return { busy, decide, pause, release };
};
