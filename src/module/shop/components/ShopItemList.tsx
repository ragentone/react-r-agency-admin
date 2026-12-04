import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useItemPrice } from '../hooks/use.item.price';
import type { ShopItems } from '../hooks/use.shop.items';
import type { IShopItemSummary } from '../item.types';
import { ShopItemTable } from './ShopItemTable';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';
import { ShopThumb } from './ShopThumb';

export const ShopItemList: React.FC<{
  list: ShopItems;
  onOpen: (item: IShopItemSummary) => void;
}> = ({ list, onOpen }) => {
  const { t } = useTranslation('shop');
  const price = useItemPrice();
  const { page, error, filter } = list;

  if (!page || error) return <ShopLoadState error={error} onRetry={list.reload} />;
  const filtered = filter.search !== '' || filter.type !== null || filter.active !== null;

  return (
    <>
      {page.items.length === 0 && (
        <Empty className="border-0">
          <EmptyHeader>
            <EmptyTitle>{t(filtered ? 'items.noHitsTitle' : 'items.emptyTitle')}</EmptyTitle>
            <EmptyDescription>
              {t(filtered ? 'items.noHitsText' : 'items.emptyText')}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {page.items.length > 0 && (
        <div className="hidden md:block">
          <ShopItemTable items={page.items} onOpen={onOpen} />
        </div>
      )}
      <div className="md:hidden">
        {page.items.map(item => (
          <ShopRow
            key={item.id}
            title={item.title}
            value={`${item.number} · ${t(`items.types.${item.type}`)} · ${price(item)}`}
            media={<ShopThumb url={item.cover} />}
            badge={!item.active && <Badge variant="secondary">{t('items.draft')}</Badge>}
            onClick={() => onOpen(item)}
          />
        ))}
      </div>
      {page.items.length < page.total && (
        <div className="p-4">
          <Button variant="outline" size="xl" fullWidth disabled={list.busy} onClick={list.more}>
            {t('items.more')}
          </Button>
        </div>
      )}
    </>
  );
};
