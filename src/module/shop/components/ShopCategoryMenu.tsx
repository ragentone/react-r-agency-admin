import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { ArrowDown, ArrowUp, Ellipsis, FolderPlus, LayoutTemplate, Pencil } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategoryActions, IShopCategoryBranch } from '../category.types';
import { SHOP_CATEGORY_MAX_DEPTH } from '../const';

/** "…" menu of a category, as in Shopware. */
export const ShopCategoryMenu: React.FC<{
  branch: IShopCategoryBranch;
  actions: IShopCategoryActions;
}> = ({ branch, actions }) => {
  const { t } = useTranslation('shop');
  const { category, depth, first, last } = branch;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          aria-label={t('categories.actions', { name: category.name })}
        >
          <Ellipsis className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56 border-border/50">
        <DropdownMenuItem className="min-h-11" onSelect={() => actions.onEdit(category)}>
          <Pencil />
          {t('categories.edit')}
        </DropdownMenuItem>
        <DropdownMenuItem className="min-h-11" onSelect={() => actions.onDesign(category)}>
          <LayoutTemplate />
          {t('categories.design')}
        </DropdownMenuItem>
        {depth < SHOP_CATEGORY_MAX_DEPTH - 1 && (
          <DropdownMenuItem className="min-h-11" onSelect={() => actions.onAddChild(category)}>
            <FolderPlus />
            {t('categories.addChild')}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="min-h-11"
          disabled={actions.disabled || first}
          onSelect={() => actions.onMove(category.id, 'up')}
        >
          <ArrowUp />
          {t('categories.moveUp')}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="min-h-11"
          disabled={actions.disabled || last}
          onSelect={() => actions.onMove(category.id, 'down')}
        >
          <ArrowDown />
          {t('categories.moveDown')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
