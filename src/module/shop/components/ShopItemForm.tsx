import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import type { ShopItemTab } from '../item.types';
import { ShopItemCards } from './ShopItemCards';
import { ShopItemSeo } from './ShopItemSeo';
import { ShopItemSpecs } from './ShopItemSpecs';

/** Article editor like Shopware: tabs "general", "specifications", "SEO" made of cards. */
export const ShopItemForm: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  // Condition and weight only exist for physical products.
  const tabs: ShopItemTab[] =
    editor.form.type === 'product' ? ['general', 'specs', 'seo'] : ['general', 'seo'];

  return (
    <Tabs
      value={tabs.includes(editor.tab) ? editor.tab : 'general'}
      onValueChange={value => editor.setTab(value as ShopItemTab)}
      className="p-3 sm:p-4"
    >
      <AdminTabsBar
        fill
        label={t('items.tabsLabel')}
        tabs={tabs.map(value => ({ value, label: t(`items.tabs.${value}`) }))}
      />
      <TabsContent value="general" className="space-y-4 pt-2">
        <ShopItemCards editor={editor} meta={meta} />
      </TabsContent>
      <TabsContent value="specs" className="pt-2">
        <AdminPanel title={t('items.cards.specs')}>
          <div className="space-y-4">
            <ShopItemSpecs editor={editor} />
          </div>
        </AdminPanel>
      </TabsContent>
      <TabsContent value="seo" className="pt-2">
        <AdminPanel title={t('items.cards.seo')}>
          <div className="space-y-4">
            <ShopItemSeo editor={editor} />
          </div>
        </AdminPanel>
      </TabsContent>
    </Tabs>
  );
};
