import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopCheckRow } from './ShopCheckRow';

type Entry = { id: string; label: string; indent?: number };

/** Long tick list: search on top, max 320px, then it scrolls. */
export const ShopCheckList: React.FC<{
  items: Entry[];
  checked: string[];
  onToggle: (id: string, on: boolean) => void;
  /** Search hint, e.g. "Kategorie suchen". Defaults to the item search. */
  placeholder?: string;
}> = ({ items, checked, onToggle, placeholder }) => {
  const { t } = useTranslation('shop');
  const [search, setSearch] = useState('');
  const needle = search.trim().toLowerCase();
  const shown = needle ? items.filter(item => item.label.toLowerCase().includes(needle)) : items;

  return (
    <div className="space-y-2">
      <Input
        size="xl"
        type="search"
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder={placeholder ?? t('items.search')}
        aria-label={placeholder ?? t('items.search')}
        className="h-12 rounded-full border-border/50 px-4 text-base"
      />
      <div className="max-h-80 overflow-y-auto rounded-md border border-border/50">
        {shown.map(item => (
          <ShopCheckRow
            key={item.id}
            label={item.label}
            indent={item.indent}
            checked={checked.includes(item.id)}
            onChange={on => onToggle(item.id, on)}
          />
        ))}
      </div>
    </div>
  );
};
