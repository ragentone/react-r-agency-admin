import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useItemPrice } from '../hooks/use.item.price';
import type { ShopItems } from '../hooks/use.shop.items';
import { formatPublishAt } from '../item.form';
import type { IShopItemSummary } from '../item.types';
import { ShopItemTable } from './ShopItemTable';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';
import { ShopThumb } from './ShopThumb';

export const ShopItemList: React.FC<{
  list: ShopItems;
  onOpen: (item: IShopItemSummary) => void;
}> = ({ list, onOpen }) => {
  const { t, i18n } = useTranslation('shop');
  const price = useItemPrice();
  const { page, error, filter, selected, toggle, toggleAll } = list;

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
          <ShopItemTable
            items={page.items}
            selected={selected}
            onToggle={toggle}
            onToggleAll={toggleAll}
            onOpen={onOpen}
          />
        </div>
      )}
      <div className="md:hidden">
        {page.items.map(item => (
          <div key={item.id} className="flex items-stretch">
            <div className="flex shrink-0 items-center border-b border-border/50 pl-4">
              <Checkbox
                aria-label={t('items.bulk.select')}
                checked={selected.includes(item.id)}
                onCheckedChange={next => toggle(item.id, next === true)}
                className="size-5"
              />
            </div>
            <div className="min-w-0 flex-1">
              <ShopRow
                title={item.title}
                value={`${item.number} · ${t(`items.types.${item.type}`)} · ${price(item)}`}
                media={<ShopThumb url={item.cover} />}
                badge={
                  item.active ? null : item.publishAt ? (
                    <Badge variant="secondary">
                      {t('items.scheduled', {
                        date: formatPublishAt(item.publishAt, i18n.language),
                      })}
                    </Badge>
                  ) : (
                    <Badge variant="secondary">{t('items.draft')}</Badge>
                  )
                }
                onClick={() => onOpen(item)}
              />
            </div>
          </div>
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
