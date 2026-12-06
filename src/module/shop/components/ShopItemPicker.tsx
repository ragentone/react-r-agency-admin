import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopItemApi } from '../item.api';
import { ShopCheckRow } from './ShopCheckRow';

type Entry = { id: string; title: string };

/** Search articles and tick the matching ones; chosen ones stay on top, list scrolls (max 320px). */
export const ShopItemPicker: React.FC<{
  chosen: Entry[];
  max: number;
  onChange: (chosen: Entry[]) => void;
}> = ({ chosen, max, onChange }) => {
  const { t } = useTranslation('shop');
  const [search, setSearch] = useState('');
  const [found, setFound] = useState<Entry[]>([]);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void ShopItemApi.list({ search, type: null, active: null }, 0).then(result => {
        if (!cancelled) setFound(result.data?.items ?? []);
      });
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [search]);

  const others = found.filter(item => !chosen.some(entry => entry.id === item.id));

  return (
    <div className="space-y-2">
      <Input
        size="xl"
        type="search"
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder={t('items.search')}
        aria-label={t('items.search')}
        className="h-12 rounded-full border-border/50 px-4 text-base"
      />
      <div className="max-h-80 overflow-y-auto rounded-md border border-border/50">
        {[...chosen, ...others].map(item => (
          <ShopCheckRow
            key={item.id}
            label={item.title}
            checked={chosen.some(entry => entry.id === item.id)}
            onChange={on => {
              if (!on) return onChange(chosen.filter(entry => entry.id !== item.id));
              if (chosen.length < max) onChange([...chosen, { id: item.id, title: item.title }]);
            }}
          />
        ))}
      </div>
    </div>
  );
};
