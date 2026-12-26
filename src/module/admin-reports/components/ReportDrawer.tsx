import { AdminBanPanel } from '@core/security/components/AdminBanPanel.tsx';
import { AdminButton, AdminDetailDrawer } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useReportActions } from '../hooks/use-report-actions';
import type { IReport } from '../types';
import { ReportDetails } from './ReportDetails';
import { ReportHistory } from './ReportHistory';
import { ReportPausePanel } from './ReportPausePanel';

interface IReportDrawerProps {
  report: IReport | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: (report: IReport) => void;
}

/** One report: who, why, earlier reports, the decision, and pausing or banning the person. */
export const ReportDrawer: React.FC<IReportDrawerProps> = ({
  report,
  open,
  onOpenChange,
  onChanged,
}) => {
  const { t } = useTranslation('admin-reports');
  const { busy, decide, pause, release } = useReportActions(onChanged);

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={next => !busy && onOpenChange(next)}
      title={t('drawer.title')}
      description={t('drawer.description')}
      loaded={report !== null}
      busy={busy !== null}
    >
      {report && (
        <div className="flex flex-col gap-6">
          <ReportDetails report={report} />
          {report.status === 'open' ? (
            <div className="grid grid-cols-2 gap-2">
              <AdminButton
                variant="outline"
                className="border-border/50"
                loading={busy === 'dismissed'}
                disabled={busy !== null}
                onClick={() => void decide(report, 'dismissed')}
              >
                {t('decide.dismissed')}
              </AdminButton>
              <AdminButton
                loading={busy === 'done'}
                disabled={busy !== null}
                onClick={() => void decide(report, 'done')}
              >
                {t('decide.done')}
              </AdminButton>
            </div>
          ) : (
            <AdminButton
              variant="outline"
              className="border-border/50"
              loading={busy === 'open'}
              disabled={busy !== null}
              onClick={() => void decide(report, 'open')}
            >
              {t('decide.open')}
            </AdminButton>
          )}
          {report.target && (
            <>
              {open && <ReportHistory report={report} targetId={report.target.id} />}
              <ReportPausePanel
                pause={report.target.pause}
                busy={busy}
                onPause={days => void pause(report, days)}
                onRelease={() => void release(report)}
              />
              <AdminBanPanel userId={report.target.id} disabled={busy !== null} />
            </>
          )}
        </div>
      )}
    </AdminDetailDrawer>
  );
};
