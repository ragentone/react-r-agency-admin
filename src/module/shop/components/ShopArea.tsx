import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { useShopAdmin } from '../hooks/use.shop.admin';
import type { ShopTab } from '../types';
import { ShopLoadState } from './ShopLoadState';
import { ShopNumberTab } from './ShopNumberTab';
import { ShopSettingsTab } from './ShopSettingsTab';
import { ShopTaxTab } from './ShopTaxTab';

const TABS: ShopTab[] = ['general', 'taxes', 'numbers'];

export const ShopArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopAdmin();
  const [tab, setTab] = useState<ShopTab>('general');
  const data = admin.data;

  let content: React.ReactNode;
  if (data) {
    content = (
      <>
        {/* `forceMount` keeps unsaved input when switching tabs. */}
        <TabsContent value="general" forceMount className="mt-0 data-[state=inactive]:hidden">
          <ShopSettingsTab admin={admin} settings={data.settings} />
        </TabsContent>
        <TabsContent value="taxes" className="mt-0">
          <ShopTaxTab admin={admin} taxRates={data.taxRates} />
        </TabsContent>
        <TabsContent value="numbers" className="mt-0">
          <AdminPanel title={t('tabs.numbers')} flush={true}>
            <ShopNumberTab admin={admin} ranges={data.numberRanges} />
          </AdminPanel>
        </TabsContent>
      </>
    );
  } else {
    content = (
      <AdminPanel flush={true}>
        <ShopLoadState error={admin.error} onRetry={admin.retry} />
      </AdminPanel>
    );
  }

  return (
    <AdminPage slot="admin-shop">
      <Tabs value={tab} onValueChange={v => setTab(v as ShopTab)} className="flex flex-col gap-4">
        <AdminTabsBar
          label={t('tabsLabel')}
          tabs={TABS.map(value => ({ value, label: t(`tabs.${value}`) }))}
        />
        {content}
      </Tabs>
    </AdminPage>
  );
};
