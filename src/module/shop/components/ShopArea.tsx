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
          <ShopNumberTab admin={admin} ranges={data.numberRanges} />
        </TabsContent>
      </>
    );
  } else {
    content = <ShopLoadState error={admin.error} onRetry={admin.retry} />;
  }

  return (
    <AdminPage slot="admin-shop">
      <Tabs value={tab} onValueChange={v => setTab(v as ShopTab)} className="flex flex-col gap-4">
        <AdminTabsBar
          label={t('tabsLabel')}
          tabs={TABS.map(value => ({ value, label: t(`tabs.${value}`) }))}
        />
        <AdminPanel flush={true}>{content}</AdminPanel>
      </Tabs>
    </AdminPage>
  );
};
