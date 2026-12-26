import { AdminStatusBadge } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IReport } from '../types';

/** State of a report; open and serious ones are red. */
export const ReportBadge: React.FC<{ report: IReport }> = ({ report }) => {
  const { t } = useTranslation('admin-reports');
  if (report.status === 'open' && report.priority > 0) {
    return <AdminStatusBadge tone="error" label={t('status.urgent')} />;
  }
  const tone = { open: 'warning', done: 'success', dismissed: 'default' } as const;
  return <AdminStatusBadge tone={tone[report.status]} label={t(`status.${report.status}`)} />;
};
