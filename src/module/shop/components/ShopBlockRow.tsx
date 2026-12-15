import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { ArrowDown, ArrowUp, Copy, Ellipsis, Eye, EyeOff, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_ICONS } from '../block.icons';
import type { IShopBlock } from '../block.types';

export type ShopBlockAction = 'up' | 'down' | 'copy' | 'toggle' | 'delete';

/** Tap to edit; order, visibility and delete in the "…" menu. */
export const ShopBlockRow: React.FC<{
  block: IShopBlock;
  first: boolean;
  last: boolean;
  full: boolean;
  disabled: boolean;
  onEdit: () => void;
  onAction: (action: ShopBlockAction) => void;
}> = ({ block, first, last, full, disabled, onEdit, onAction }) => {
  const { t } = useTranslation('shop');
  const { t: tBase } = useTranslation('base');
  const [confirming, setConfirming] = useState(false);
  const Icon = SHOP_BLOCK_ICONS[block.type];
  const name = block.title || t(`home.types.${block.type}`);
  // The article list can only be moved.
  const fixed = block.type === 'listing';
  const order = [
    { key: 'up', icon: ArrowUp, label: 'home.up', off: first },
    { key: 'down', icon: ArrowDown, label: 'home.down', off: last },
  ] as const;
  const others = [
    { key: 'copy', icon: Copy, label: 'home.copy', off: full },
    {
      key: 'toggle',
      icon: block.active ? EyeOff : Eye,
      label: block.active ? 'home.hide' : 'home.show',
      off: false,
    },
  ] as const;
  const actions = fixed ? order : [...order, ...others];
  const select = (key: ShopBlockAction) => (key === 'delete' ? setConfirming(true) : onAction(key));

  return (
    <div className="flex items-center border-b border-border/50 pr-2">
      <button
        type="button"
        onClick={onEdit}
        disabled={fixed}
        className="flex min-h-18 min-w-0 flex-1 items-center gap-3 px-4 py-2 text-left transition-colors focus-visible:bg-accent focus-visible:outline-none enabled:hover:bg-accent/50"
      >
        <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <span className="min-w-0">
          <span className="block truncate text-body font-bold">{name}</span>
          <span className="block truncate text-caption text-muted-foreground">
            {t(`home.types.${block.type}`)}
            {!block.active && ` · ${t('home.hidden')}`}
          </span>
        </span>
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-xl"
            className="shrink-0 rounded-full"
            disabled={disabled}
            aria-label={t('home.actions', { name })}
          >
            <Ellipsis className="size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-56 border-border/50">
          {actions.map(({ key, icon: ActionIcon, label, off }) => (
            <DropdownMenuItem
              key={key}
              className="min-h-11"
              disabled={off}
              onSelect={() => select(key)}
            >
              <ActionIcon />
              {t(label)}
            </DropdownMenuItem>
          ))}
          {!fixed && (
            <>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem
                variant="destructive"
                className="min-h-11"
                onSelect={() => select('delete')}
              >
                <Trash2 />
                {t('delete')}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <AppDrawer
        open={confirming}
        onOpenChange={setConfirming}
        size="auto"
        title={t('home.deleteTitle')}
        footer={
          <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" size="xl" onClick={() => setConfirming(false)}>
              {tBase('confirm.cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="xl"
              onClick={() => {
                setConfirming(false);
                onAction('delete');
              }}
            >
              {t('delete')}
            </Button>
          </div>
        }
      >
        <p className="px-4 py-2 text-body text-muted-foreground">{name}</p>
      </AppDrawer>
    </div>
  );
};
