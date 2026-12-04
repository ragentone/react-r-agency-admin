import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@ui/shad-cn/components/command.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui/shad-cn/components/popover.tsx';
import { Search } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SHOP_ITEMS_ROUTE, adminShopCategoryPagePath } from '../const';
import { type IShopSearchResult, ShopSearchApi } from '../search.api';
import { setItemJump, SHOP_JUMP_EVENT } from '../shop.jump';

const MIN_LENGTH = 2;
const DELAY_MS = 250;

/** Search for articles and categories; a hit opens the article or the category page. */
export const ShopGlobalSearch: React.FC = () => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<IShopSearchResult | null>(null);

  useEffect(() => {
    const q = query.trim();
    if (q.length < MIN_LENGTH) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void ShopSearchApi.search(q).then(response => {
        if (!cancelled) setResult(response.data ?? null);
      });
    }, DELAY_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  const openItem = (item: IShopSearchResult['items'][number]) => {
    close();
    setItemJump(item);
    // Already on the articles page the event is enough; elsewhere the page takes the hit on mount.
    window.dispatchEvent(new Event(SHOP_JUMP_EVENT));
    void navigate({ to: ADMIN_SHOP_ITEMS_ROUTE });
  };

  const openCategory = (id: string) => {
    close();
    void navigate({ to: adminShopCategoryPagePath(id) });
  };

  // Hits only count for the query they were searched for.
  const shown = query.trim().length >= MIN_LENGTH ? result : null;
  const hasHits = Boolean(shown && (shown.items.length || shown.categories.length));

  return (
    <Popover open={open} onOpenChange={next => (next ? setOpen(true) : close())}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon-xl" aria-label={t('search.open')}>
          <Search className="size-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] border-border/50 p-0">
        <Command shouldFilter={false}>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder={t('search.placeholder')}
          />
          <CommandList>
            {query.trim().length < MIN_LENGTH && (
              <p className="p-4 text-caption text-muted-foreground">{t('search.hint')}</p>
            )}
            {query.trim().length >= MIN_LENGTH && !hasHits && (
              <p className="p-4 text-caption text-muted-foreground">{t('search.none')}</p>
            )}
            {shown && shown.items.length > 0 && (
              <CommandGroup heading={t('search.items')}>
                {shown.items.map(item => (
                  <CommandItem key={item.id} value={item.id} onSelect={() => openItem(item)}>
                    <span className="truncate">{item.title}</span>
                    <span className="ml-auto text-muted-foreground tabular-nums">
                      {item.number}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {shown && shown.categories.length > 0 && (
              <CommandGroup heading={t('search.categories')}>
                {shown.categories.map(category => (
                  <CommandItem
                    key={category.id}
                    value={category.id}
                    onSelect={() => openCategory(category.id)}
                  >
                    <span className="truncate">{category.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
