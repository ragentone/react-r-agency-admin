import { relativeTime } from '@core/security/utils/format';
import type { IAdminColumn } from '@ui/admin-kit';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { IReport } from '../types';
import { ReportAvatar } from './ReportAvatar';
import { ReportBadge } from './ReportBadge';

/** Person with reason below, state, reporter and time. */
export const useReportColumns = (): IAdminColumn<IReport>[] => {
  const { t, i18n } = useTranslation('admin-reports');
  return useMemo(
    () => [
      {
        id: 'target',
        header: t('col.target'),
        cell: report => (
          <span className="flex items-center gap-3 py-1">
            <ReportAvatar person={report.target} />
            <span className="flex flex-col">
              <span className="font-bold">{report.target?.alias ?? t('deleted')}</span>
              <span className="max-w-36 truncate text-caption text-muted-foreground sm:max-w-none">
                {t(`reason.${report.reason}`)}
              </span>
            </span>
          </span>
        ),
      },
      {
        id: 'status',
        header: t('col.status'),
        cell: report => <ReportBadge report={report} />,
      },
      {
        id: 'reporter',
        header: t('col.reporter'),
        hideBelow: 'lg',
        cell: report => (
          <span className="text-muted-foreground">{report.reporter?.alias ?? t('deleted')}</span>
        ),
      },
      {
        id: 'time',
        header: t('col.time'),
        align: 'right',
        cell: report => (
          <span className="whitespace-nowrap text-muted-foreground">
            {relativeTime(report.reportedAt, i18n.language)}
          </span>
        ),
      },
    ],
    [t, i18n.language]
  );
};
