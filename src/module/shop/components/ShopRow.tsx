import { ChevronRight } from 'lucide-react';
import React from 'react';

/** List row in X style: the whole row opens the drawer. */
export const ShopRow: React.FC<{
  title: string;
  value: string;
  badge?: React.ReactNode;
  /** Leading element, e.g. a thumbnail. */
  media?: React.ReactNode;
  onClick: () => void;
}> = ({ title, value, badge, media, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex min-h-16 w-full items-center gap-3 border-b border-border/50 px-4 py-3 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none"
  >
    {media}
    <span className="min-w-0 flex-1">
      <span className="flex items-center gap-2">
        <span className="truncate text-body font-bold">{title}</span>
        {badge}
      </span>
      <span className="block truncate text-caption text-muted-foreground tabular-nums">
        {value}
      </span>
    </span>
    <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
  </button>
);
