import { AdminKeyValue } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IReport } from '../types';
import { ReportAvatar } from './ReportAvatar';
import { ReportBadge } from './ReportBadge';

/** The reported person on top, then what was reported by whom. */
export const ReportDetails: React.FC<{ report: IReport }> = ({ report }) => {
  const { t, i18n } = useTranslation('admin-reports');
  const { target, reporter } = report;
  const time = new Date(report.reportedAt).toLocaleString(i18n.language, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <ReportAvatar person={target} className="size-14" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-title font-bold">{target?.alias ?? t('deleted')}</h2>
          {target && (
            <p className="text-caption text-muted-foreground">
              {t('drawer.reports', { count: target.reports })}
            </p>
          )}
        </div>
        <ReportBadge report={report} />
      </div>
      <AdminKeyValue
        items={[
          { label: t('drawer.reason'), value: t(`reason.${report.reason}`) },
          {
            label: t('drawer.text'),
            value: report.text ? (
              <span className="whitespace-pre-wrap">{report.text}</span>
            ) : (
              <span className="text-muted-foreground">{t('drawer.noText')}</span>
            ),
          },
          {
            label: t('drawer.reporter'),
            value: reporter ? (
              <>
                {reporter.alias}
                <span className="block text-caption text-muted-foreground">
                  {t('drawer.sent', { count: reporter.sent })}
                  {reporter.dismissed > 0 &&
                    ` · ${t('drawer.dismissed', { count: reporter.dismissed })}`}
                </span>
              </>
            ) : (
              t('deleted')
            ),
          },
          { label: t('drawer.source'), value: t(`source.${report.source}`) },
          { label: t('drawer.time'), value: time },
        ]}
      />
      <p className="text-caption text-muted-foreground">{t('drawer.noProof')}</p>
    </section>
  );
};
