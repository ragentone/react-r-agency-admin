import { relativeTime } from '@core/security/utils/format';
import { AdminListRow, AdminPanel, AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_REPORTS_HISTORY } from '../const';
import { useReports } from '../hooks/use-reports';
import type { IReport } from '../types';
import { ReportBadge } from './ReportBadge';

/** Other reports about the same person. Nothing is shown when there are none. */
export const ReportHistory: React.FC<{ report: IReport; targetId: string }> = ({
  report,
  targetId,
}) => {
  const { t, i18n } = useTranslation('admin-reports');
  const { reports } = useReports({
    filter: 'all',
    targetId,
    // One more: this report is part of the answer.
    limit: ADMIN_REPORTS_HISTORY + 1,
    offset: 0,
  });
  const others = (reports ?? [])
    .filter(item => item.id !== report.id)
    .slice(0, ADMIN_REPORTS_HISTORY);
  if (!others.length) return null;

  return (
    <AdminSection title={t('history.title')}>
      <AdminPanel flush>
        {others.map(item => (
          <AdminListRow
            key={item.id}
            title={t(`reason.${item.reason}`)}
            meta={[
              item.reporter?.alias ?? t('deleted'),
              relativeTime(item.reportedAt, i18n.language),
            ].join(' · ')}
            end={<ReportBadge report={item} />}
          />
        ))}
      </AdminPanel>
    </AdminSection>
  );
};
