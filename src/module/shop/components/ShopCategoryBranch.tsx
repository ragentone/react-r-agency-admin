import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@ui/shad-cn/components/collapsible.tsx';
import { ChevronRight, EyeOff, Folder, FolderOpen } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategoryActions, IShopCategoryBranch } from '../category.types';
import type { CategoryDrag } from '../hooks/use.category.drag';
import { ShopCategoryGrip } from './ShopCategoryGrip';
import { ShopCategoryMenu } from './ShopCategoryMenu';
import { ShopDropLine } from './ShopDropLine';

export interface IShopTreeState {
  isOpen: (id: string) => boolean;
  setOpen: (id: string, open: boolean) => void;
  drag: CategoryDrag;
  /** No dragging while searching or saving. */
  locked: boolean;
}

/** One category with its subcategories. */
export const ShopCategoryBranch: React.FC<{
  branch: IShopCategoryBranch;
  tree: IShopTreeState;
  actions: IShopCategoryActions;
}> = ({ branch, tree, actions }) => {
  const { t } = useTranslation('shop');
  const { category, children } = branch;
  const open = children.length > 0 && tree.isOpen(category.id);
  const Icon = open ? FolderOpen : Folder;
  const zone = tree.drag.zoneOf(category.id);

  return (
    <li>
      <Collapsible open={open} onOpenChange={next => tree.setOpen(category.id, next)}>
        <div
          data-category-row={category.id}
          data-open={open}
          className={`relative flex items-center rounded-lg transition-colors hover:bg-accent/50 ${zone === 'inside' ? 'bg-accent ring-2 ring-foreground ring-inset' : ''} ${tree.drag.dragId === category.id ? 'opacity-50' : ''}`}
        >
          <ShopDropLine zone={zone} />
          <ShopCategoryGrip
            id={category.id}
            name={category.name}
            disabled={tree.locked}
            drag={tree.drag}
          />
          {children.length > 0 ? (
            <CollapsibleTrigger
              render={<Button type="button" variant="ghost" size="icon-xl" />}
              className="shrink-0 rounded-full"
              aria-label={t(open ? 'categories.collapse' : 'categories.expand', {
                name: category.name,
              })}
            >
              <ChevronRight className={`size-4 transition-transform ${open ? 'rotate-90' : ''}`} />
            </CollapsibleTrigger>
          ) : (
            <span className="size-12 shrink-0" aria-hidden="true" />
          )}
          <button
            type="button"
            onClick={() => actions.onEdit(category)}
            className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-lg px-1 text-left focus-visible:bg-accent focus-visible:outline-none"
          >
            <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span
              className={`truncate text-body font-bold ${category.active ? '' : 'text-muted-foreground'}`}
            >
              {category.name}
            </span>
            {!category.active && (
              <EyeOff
                className="size-4 shrink-0 text-muted-foreground"
                role="img"
                aria-label={t('categories.hidden')}
              />
            )}
          </button>
          <ShopCategoryMenu branch={branch} actions={actions} />
        </div>
        {children.length > 0 && (
          <CollapsibleContent className="duration-150 data-[ending-style]:h-0 data-[starting-style]:h-0">
            <ul className="ml-5 border-l border-border/50 pl-1">
              {children.map(child => (
                <ShopCategoryBranch
                  key={child.category.id}
                  branch={child}
                  tree={tree}
                  actions={actions}
                />
              ))}
            </ul>
          </CollapsibleContent>
        )}
      </Collapsible>
    </li>
  );
};
