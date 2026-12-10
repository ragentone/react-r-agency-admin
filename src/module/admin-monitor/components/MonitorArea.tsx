import { AdminTabsBar } from '@ui/admin-kit';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MonitorAlertsArea } from './alerts/MonitorAlertsArea';
import { MonitorAppArea } from './app/MonitorAppArea';
import { MonitorHistoryArea } from './history/MonitorHistoryArea';
import { MonitorJobsArea } from './jobs/MonitorJobsArea';
import { MonitorProcessesArea } from './system/MonitorProcessesArea';
import { MonitorSystemArea } from './system/MonitorSystemArea';

const TABS = ['system', 'app', 'jobs', 'processes', 'alerts', 'history'] as const;

/** Composes the monitor page: tabs "System | App | Jobs | Processes | Alerts | History". */
export const MonitorArea: React.FC = () => {
  const { t } = useTranslation('admin-monitor');
  const [tab, setTab] = useState<string>(TABS[0]);

  return (
    <>
      <Tabs value={tab} onValueChange={setTab} className="flex flex-col gap-4">
        <AdminTabsBar
          label={t('title')}
          tabs={TABS.map(value => ({ value, label: t(`tabs.${value}`) }))}
        />
        {TABS.map(value => (
          <TabsContent key={value} value={value} className="mt-0">
            {value === 'system' && <MonitorSystemArea />}
            {value === 'app' && <MonitorAppArea />}
            {value === 'jobs' && <MonitorJobsArea />}
            {value === 'processes' && <MonitorProcessesArea />}
            {value === 'alerts' && <MonitorAlertsArea />}
            {value === 'history' && <MonitorHistoryArea />}
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
};
