import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import { Image as ImageIcon } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopItems } from '../hooks/use.shop.items';
import type { IShopItemSummary } from '../item.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';

export const ShopItemList: React.FC<{
  list: ShopItems;
  onOpen: (item: IShopItemSummary) => void;
}> = ({ list, onOpen }) => {
  const { t, i18n } = useTranslation('shop');
  const money = new Intl.NumberFormat(i18n.language, { style: 'currency', currency: 'EUR' });
  const { page, error, filter } = list;

  if (!page || error) return <ShopLoadState error={error} onRetry={list.reload} />;
  const filtered = filter.search !== '' || filter.type !== null || filter.active !== null;

  const price = (item: IShopItemSummary) => {
    if (item.priceMode === 'on_request') return t('items.modes.on_request');
    if (item.price === null) return t('items.noPrice');
    const amount = money.format(item.price / 100);
    return item.priceMode === 'fixed' ? amount : `${t(`items.modes.${item.priceMode}`)} ${amount}`;
  };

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
      {page.items.map(item => (
        <ShopRow
          key={item.id}
          title={item.title}
          value={`${item.number} · ${t(`items.types.${item.type}`)} · ${price(item)}`}
          media={
            item.cover ? (
              <img
                src={item.cover}
                alt=""
                loading="lazy"
                className="size-14 shrink-0 rounded-xl border border-border/50 object-cover"
              />
            ) : (
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border/50 text-muted-foreground">
                <ImageIcon className="size-5" aria-hidden="true" />
              </span>
            )
          }
          badge={!item.active && <Badge variant="secondary">{t('items.draft')}</Badge>}
          onClick={() => onOpen(item)}
        />
      ))}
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
