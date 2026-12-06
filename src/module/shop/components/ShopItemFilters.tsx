import { Input } from '@ui/shad-cn/components/input.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopItems } from '../hooks/use.shop.items';
import { SHOP_ITEM_TYPES, type ShopItemType } from '../item.types';
import { ShopSelect } from './ShopSelect';

export const ShopItemFilters: React.FC<{ list: ShopItems }> = ({ list }) => {
  const { t } = useTranslation('shop');
  const { filter, change } = list;
  return (
    <div className="space-y-2 border-b border-border/50 p-4 md:flex md:items-center md:gap-2 md:space-y-0">
      <Input
        size="xl"
        type="search"
        value={filter.search}
        placeholder={t('items.search')}
        aria-label={t('items.search')}
        onChange={event => change({ search: event.target.value })}
        className="h-12 rounded-full border-border/50 px-4 text-base md:flex-1"
      />
      <div className="grid grid-cols-2 gap-2 md:w-96">
        <ShopSelect
          id="shop-items-type"
          aria-label={t('items.type')}
          value={filter.type ?? 'all'}
          options={[
            { value: 'all', label: t('items.allTypes') },
            ...SHOP_ITEM_TYPES.map(value => ({ value, label: t(`items.types.${value}`) })),
          ]}
          onChange={value => change({ type: value === 'all' ? null : (value as ShopItemType) })}
        />
        <ShopSelect
          id="shop-items-status"
          aria-label={t('items.status')}
          value={filter.active === null ? 'all' : String(filter.active)}
          options={[
            { value: 'all', label: t('items.allStatus') },
            { value: 'true', label: t('items.published') },
            { value: 'false', label: t('items.draft') },
          ]}
          onChange={value => change({ active: value === 'all' ? null : value === 'true' })}
        />
      </div>
    </div>
  );
};
