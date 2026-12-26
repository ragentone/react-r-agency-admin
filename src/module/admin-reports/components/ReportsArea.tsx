import { AdminDataTable, AdminPager, AdminToolbar, useAdminList } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useReports } from '../hooks/use-reports';
import type { IReport, ReportFilter } from '../types';
import { useReportColumns } from './report.columns';
import { ReportDrawer } from './ReportDrawer';

const FILTERS: ReportFilter[] = ['open', 'done', 'dismissed', 'all'];

/** `/admin/reports`: open reports first, tap → details and decision. */
export const ReportsArea: React.FC = () => {
  const { t } = useTranslation('admin-reports');
  const list = useAdminList();
  const [filter, setFilter] = useState<ReportFilter>('open');
  const { page, size } = list.query;
  const { reports, total, open, failed, reload } = useReports({
    filter,
    limit: size,
    offset: (page - 1) * size,
  });
  const columns = useReportColumns();
  // Kept here: a decided report leaves the list "open", the drawer still shows it.
  const [selected, setSelected] = useState<IReport | null>(null);

  const changeFilter = (value: string) => {
    setFilter(value as ReportFilter);
    list.resetPage();
  };
  const show = (report: IReport) => {
    setSelected(report);
    list.open(report.id);
  };
  const changed = (report: IReport) => {
    setSelected(report);
    // The last one of a later page was decided → that page no longer exists.
    if (reports?.length === 1 && page > 1 && filter !== 'all') list.resetPage();
    else void reload();
  };

  return (
    <>
      <AdminToolbar
        filter={{
          label: t('filter.label'),
          value: filter,
          onChange: changeFilter,
          tabs: FILTERS.map(value => ({
            value,
            label: t(`filter.${value}`),
            count: value === 'open' ? open : undefined,
          })),
        }}
      />
      <AdminDataTable
        rows={reports}
        columns={columns}
        rowKey={report => report.id}
        rowLabel={report => report.target?.alias ?? t('deleted')}
        onOpen={show}
        error={failed ? t('error') : null}
        onRetry={() => void reload()}
        empty={{ title: t(`empty.${filter}`), text: t('emptyText') }}
      />
      {total > 10 && <AdminPager {...list.pagerProps(total)} />}
      <ReportDrawer
        key={list.drawerKey}
        report={selected}
        open={list.drawerProps.open}
        onOpenChange={list.drawerProps.onOpenChange}
        onChanged={changed}
      />
    </>
  );
};
