import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import type { ShopItemTab } from '../item.types';
import { ShopItemAssign } from './ShopItemAssign';
import { ShopItemGeneral } from './ShopItemGeneral';
import { ShopItemPrice } from './ShopItemPrice';
import { ShopItemSeo } from './ShopItemSeo';

const TABS: ShopItemTab[] = ['general', 'price', 'assign', 'seo'];

export const ShopItemForm: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  return (
    <Tabs
      value={editor.tab}
      onValueChange={value => editor.setTab(value as ShopItemTab)}
      className="p-4"
    >
      <AdminTabsBar
        fill
        label={t('items.tabsLabel')}
        tabs={TABS.map(value => ({ value, label: t(`items.tabs.${value}`) }))}
      />
      <TabsContent value="general" className="space-y-4 pt-2">
        <ShopItemGeneral editor={editor} />
      </TabsContent>
      <TabsContent value="price" className="space-y-4 pt-2">
        <ShopItemPrice editor={editor} meta={meta} />
      </TabsContent>
      <TabsContent value="assign" className="space-y-6 pt-2">
        <ShopItemAssign editor={editor} meta={meta} />
      </TabsContent>
      <TabsContent value="seo" className="space-y-4 pt-2">
        <ShopItemSeo editor={editor} />
      </TabsContent>
    </Tabs>
  );
};
