import { AdminTabsPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { MonitorAlertsArea } from './alerts/MonitorAlertsArea';
import { MonitorAppArea } from './app/MonitorAppArea';
import { MonitorHistoryArea } from './history/MonitorHistoryArea';
import { MonitorJobsArea } from './jobs/MonitorJobsArea';
import { MonitorProcessesArea } from './system/MonitorProcessesArea';
import { MonitorSystemArea } from './system/MonitorSystemArea';

const TABS = [
  { value: 'system', content: <MonitorSystemArea /> },
  { value: 'app', content: <MonitorAppArea /> },
  { value: 'jobs', content: <MonitorJobsArea /> },
  { value: 'processes', content: <MonitorProcessesArea /> },
  { value: 'alerts', content: <MonitorAlertsArea /> },
  { value: 'history', content: <MonitorHistoryArea /> },
];

/** Composes the monitor page: tabs "System | App | Jobs | Processes | Alerts | History". */
export const MonitorArea: React.FC = () => {
  const { t } = useTranslation('admin-monitor');
  return (
    <AdminTabsPage
      label={t('title')}
      panel={false}
      tabs={TABS.map(tab => ({ ...tab, label: t(`tabs.${tab.value}`) }))}
    />
  );
};
