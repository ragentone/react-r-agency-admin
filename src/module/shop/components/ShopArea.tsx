import { AdminPanel, AdminTabsPage, type IAdminTabsPageTab } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useShopAdmin } from '../hooks/use.shop.admin';
import { ShopLoadState } from './ShopLoadState';
import { ShopNumberTab } from './ShopNumberTab';
import { ShopSettingsTab } from './ShopSettingsTab';
import { ShopTaxTab } from './ShopTaxTab';

export const ShopArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopAdmin();
  const data = admin.data;

  const loading = (
    <AdminPanel flush={true}>
      <ShopLoadState error={admin.error} onRetry={admin.retry} />
    </AdminPanel>
  );
  const tabs: Omit<IAdminTabsPageTab, 'label'>[] = [
    // `keepMounted` keeps unsaved input when switching tabs.
    {
      value: 'general',
      keepMounted: true,
      content: data ? <ShopSettingsTab admin={admin} settings={data.settings} /> : loading,
    },
    {
      value: 'taxes',
      content: data ? <ShopTaxTab admin={admin} taxRates={data.taxRates} /> : loading,
    },
    {
      value: 'numbers',
      content: data ? (
        <AdminPanel title={t('tabs.numbers')} flush={true}>
          <ShopNumberTab admin={admin} ranges={data.numberRanges} />
        </AdminPanel>
      ) : (
        loading
      ),
    },
  ];

  return (
    <AdminTabsPage
      label={t('tabsLabel')}
      panel={false}
      tabs={tabs.map(tab => ({ ...tab, label: t(`tabs.${tab.value}`) }))}
    />
  );
};
