import { ADMIN_SYSTEM_VIEW_KEY } from '@module/admin/const';
import { AdminTabsPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { SystemTab } from '../types';
import { SystemDatabaseTab } from './SystemDatabaseTab';
import { SystemDeploysTab } from './SystemDeploysTab';
import { SystemRuntimeTab } from './SystemRuntimeTab';
import { SystemStorageTab } from './SystemStorageTab';

const TABS: { value: SystemTab; content: React.ReactNode }[] = [
  { value: 'deployments', content: <SystemDeploysTab /> },
  { value: 'storage', content: <SystemStorageTab /> },
  { value: 'database', content: <SystemDatabaseTab /> },
  { value: 'runtime', content: <SystemRuntimeTab /> },
];

/** `/admin/system`: deployments, server storage, database, runtime. */
export const SystemArea: React.FC = () => {
  const { t } = useTranslation('admin-system');
  return (
    <AdminTabsPage
      label={t('system.tabsLabel')}
      storageKey={ADMIN_SYSTEM_VIEW_KEY}
      tabs={TABS.map(tab => ({
        ...tab,
        label: t(`system.tabs.${tab.value}`),
        content: <div className="pb-4">{tab.content}</div>,
      }))}
    />
  );
};
