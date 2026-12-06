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

/** Article editor: one tab per topic, cards inside. Variants only for products. */
export const ShopItemForm: React.FC<{
  editor: ItemForm;
  meta: IShopItemMeta;
  itemId: string | null;
}> = ({ editor, meta, itemId }) => {
  const { t } = useTranslation('shop');
  const isProduct = editor.form.type === 'product';
  const tabs: ShopItemTab[] = [
    'general',
    'media',
    ...(isProduct ? (['variants'] as ShopItemTab[]) : []),
    'specs',
    'fields',
    'assign',
    'seo',
  ];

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
      {tabs.map(tab => (
        <TabsContent key={tab} value={tab} className="space-y-4 pt-2">
          {tab === 'seo' ? (
            <AdminPanel title={t('items.cards.seo')}>
              <div className="space-y-4">
                <ShopItemSeo editor={editor} />
              </div>
            </AdminPanel>
          ) : (
            <ShopItemCards tab={tab} editor={editor} meta={meta} itemId={itemId} />
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
};
