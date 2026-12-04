import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ArrowDown, ArrowUp } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategoryNode, ShopMoveDirection } from '../category.types';

const INDENT = ['pl-4', 'pl-10', 'pl-16'];

/** Tap the text to edit, arrows sort among siblings. */
export const ShopCategoryRow: React.FC<{
  node: IShopCategoryNode;
  disabled: boolean;
  onEdit: () => void;
  onMove: (direction: ShopMoveDirection) => void;
}> = ({ node, disabled, onEdit, onMove }) => {
  const { t } = useTranslation('shop');
  const { category, depth, first, last } = node;
  return (
    <div className="flex items-center border-b border-border/50 pr-2">
      <button
        type="button"
        onClick={onEdit}
        className={`flex min-h-16 min-w-0 flex-1 flex-col justify-center py-2 pr-2 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none ${INDENT[Math.min(depth, 2)]}`}
      >
        <span className="flex max-w-full items-center gap-2">
          <span className="truncate text-body font-bold">{category.name}</span>
          {!category.active && <Badge variant="secondary">{t('categories.hidden')}</Badge>}
        </span>
        <span className="max-w-full truncate text-caption text-muted-foreground">
          /{category.slug}
        </span>
      </button>
      {(['up', 'down'] as const).map(direction => (
        <Button
          key={direction}
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          disabled={disabled || (direction === 'up' ? first : last)}
          aria-label={t(`categories.${direction}`, { name: category.name })}
          onClick={() => onMove(direction)}
        >
          {direction === 'up' ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
        </Button>
      ))}
    </div>
  );
};
