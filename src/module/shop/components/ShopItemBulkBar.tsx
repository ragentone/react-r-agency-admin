import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { flattenCategories } from '../category.tree';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import type { ShopItems } from '../hooks/use.shop.items';
import { ShopItemApi } from '../item.api';
import type { ShopItemBulkAction } from '../item.types';
import { ShopSelect } from './ShopSelect';

const NONE = 'none';

/** Actions for the checked articles; shown only while something is checked. */
export const ShopItemBulkBar: React.FC<{ list: ShopItems; meta: IShopItemMeta }> = ({
  list,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const [busy, setBusy] = useState(false);
  const count = list.selected.length;
  if (count === 0) return null;

  const run = async (action: ShopItemBulkAction, categoryId = '') => {
    setBusy(true);
    const result = await ShopItemApi.bulk(action, list.selected, categoryId);
    setBusy(false);
    if (!result.data) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('items.bulk.done', result.data));
    list.reload();
  };

  const options = flattenCategories(meta.categories).map(({ category, depth }) => ({
    value: category.id,
    label: `${'– '.repeat(depth)}${category.name}`,
  }));

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border/50 bg-accent/50 p-4">
      <p className="mr-auto text-body font-bold tabular-nums">
        {t('items.bulk.selected', { count })}
      </p>
      <Button size="sm" variant="outline" disabled={busy} onClick={() => void run('activate')}>
        {t('items.bulk.activate')}
      </Button>
      <Button size="sm" variant="outline" disabled={busy} onClick={() => void run('deactivate')}>
        {t('items.bulk.deactivate')}
      </Button>
      <div className="w-full sm:w-64">
        <ShopSelect
          id="shop-items-bulk-category"
          aria-label={t('items.bulk.category')}
          value={NONE}
          options={[{ value: NONE, label: t('items.bulk.category') }, ...options]}
          onChange={value => {
            if (value !== NONE) void run('addCategory', value);
          }}
        />
      </div>
      <Button size="sm" variant="ghost" onClick={() => list.toggleAll(false)}>
        {t('items.bulk.clear')}
      </Button>
    </div>
  );
};
