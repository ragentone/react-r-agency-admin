import React from 'react';
import { useTranslation } from 'react-i18next';

import { formatSize, type IShopLibraryItem } from '../library.types';

/** List view (Shopware): one line per item with type and size. */
export const ShopLibraryRows: React.FC<{
  items: IShopLibraryItem[];
  selectedId?: string | null;
  onItem: (item: IShopLibraryItem) => void;
}> = ({ items, selectedId = null, onItem }) => {
  const { t } = useTranslation('shop');
  return (
    <ul className="divide-y divide-border/50">
      {items.map(item => (
        <li key={item.id}>
          <button
            type="button"
            aria-pressed={item.id === selectedId}
            onClick={() => onItem(item)}
            className={`flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-accent/50 ${item.id === selectedId ? 'bg-accent' : ''}`}
          >
            <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border/50 bg-muted">
              {item.kind === 'image' && (
                <img src={item.url} alt="" className="size-full object-cover" loading="lazy" />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-bold">
              {item.title || t(`library.kind.${item.kind}`)}
            </span>
            <span className="hidden w-20 text-caption text-muted-foreground md:block">
              {t(`library.kind.${item.kind}`)}
            </span>
            <span className="w-16 text-right text-caption text-muted-foreground tabular-nums">
              {formatSize(item.size)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};
