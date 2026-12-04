import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ArrowDown, ArrowUp } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopMoveDirection } from '../category.types';
import type { IShopReference } from '../reference.types';
import { ShopThumb } from './ShopThumb';

/** Tap to edit, arrows change the order in the shop. */
export const ShopReferenceRow: React.FC<{
  reference: IShopReference;
  first: boolean;
  last: boolean;
  disabled: boolean;
  onEdit: () => void;
  onMove: (direction: ShopMoveDirection) => void;
}> = ({ reference, first, last, disabled, onEdit, onMove }) => {
  const { t } = useTranslation('shop');
  return (
    <div className="flex items-center border-b border-border/50 pr-2">
      <button
        type="button"
        onClick={onEdit}
        className="flex min-h-18 min-w-0 flex-1 items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none"
      >
        <ShopThumb url={reference.images[0]?.url} />
        <span className="truncate text-body font-bold">{reference.title}</span>
        {!reference.active && <Badge variant="secondary">{t('items.draft')}</Badge>}
      </button>
      {(['up', 'down'] as const).map(direction => (
        <Button
          key={direction}
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          disabled={disabled || (direction === 'up' ? first : last)}
          aria-label={t(`references.${direction}`, { name: reference.title })}
          onClick={() => onMove(direction)}
        >
          {direction === 'up' ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
        </Button>
      ))}
    </div>
  );
};
