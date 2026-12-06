import { Check, FileText, Film } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { formatSize, type IShopLibraryItem } from '../library.types';

/** One Mediathek item as card: square preview, check mark on hover or when selected. */
export const ShopLibraryTile: React.FC<{
  item: IShopLibraryItem;
  selected?: boolean;
  onClick: () => void;
}> = ({ item, selected = false, onClick }) => {
  const { t } = useTranslation('shop');
  const Icon = item.kind === 'video' ? Film : FileText;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex w-full flex-col gap-2 rounded-xl p-1 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none ${selected ? 'bg-accent' : ''}`}
    >
      <span className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted">
        {item.kind === 'image' ? (
          <img src={item.url} alt={item.alt} className="size-full object-cover" loading="lazy" />
        ) : (
          <Icon className="size-10 text-muted-foreground" aria-hidden="true" />
        )}
        <span
          className={`absolute top-2 left-2 flex size-5 items-center justify-center rounded-full border border-border/50 bg-background transition-opacity ${selected ? 'bg-foreground text-background opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        >
          <Check className="size-3" aria-hidden="true" />
        </span>
      </span>
      <span className="truncate px-1 text-sm font-bold">
        {item.title || t(`library.kind.${item.kind}`)}
      </span>
      <span className="px-1 text-caption text-muted-foreground tabular-nums">
        {t(`library.kind.${item.kind}`)} · {formatSize(item.size)}
      </span>
    </button>
  );
};
