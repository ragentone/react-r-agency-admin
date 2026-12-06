import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { buildTree, filterTree } from '../category.tree';
import type { IShopCategory, IShopCategoryActions } from '../category.types';
import { useCategoryDrag } from '../hooks/use.category.drag';
import { ShopCategoryBranch } from './ShopCategoryBranch';

/** Shopware-like category tree: search, open and close, "…" menu per category. */
export const ShopCategoryTree: React.FC<{
  categories: IShopCategory[];
  actions: IShopCategoryActions;
}> = ({ categories, actions }) => {
  const { t } = useTranslation('shop');
  const [query, setQuery] = useState('');
  // Everything is open until it gets closed, so new categories show up at once.
  const [closed, setClosed] = useState<ReadonlySet<string>>(new Set());
  const searching = query.trim() !== '';
  const branches = filterTree(buildTree(categories), query);

  const setOpen = (id: string, open: boolean) =>
    setClosed(previous => {
      const next = new Set(previous);
      if (open) next.delete(id);
      else next.add(id);
      return next;
    });
  const allOpen = closed.size === 0;
  const toggleAll = () => setClosed(new Set(allOpen ? categories.map(item => item.id) : []));
  const Toggle = allOpen ? ChevronsDownUp : ChevronsUpDown;
  const drag = useCategoryDrag(categories, (id, drop) => {
    // Open the new parent, so the moved category stays visible.
    if (drop.parentId) setOpen(drop.parentId, true);
    actions.onPlace(id, drop);
  });

  return (
    <>
      <div className="flex items-center gap-2 border-b border-border/50 p-3">
        <Input
          size="xl"
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={t('categories.search')}
          aria-label={t('categories.search')}
          className="h-12 flex-1 rounded-full border-border/50 px-4 text-base"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          disabled={searching}
          aria-label={t(allOpen ? 'categories.collapseAll' : 'categories.expandAll')}
          onClick={toggleAll}
        >
          <Toggle className="size-5" />
        </Button>
      </div>
      {branches.length === 0 ? (
        <p className="p-6 text-center text-body text-muted-foreground">{t('categories.noMatch')}</p>
      ) : (
        <ul className="p-2">
          {branches.map(branch => (
            <ShopCategoryBranch
              key={branch.category.id}
              branch={branch}
              tree={{
                isOpen: id => searching || !closed.has(id),
                setOpen,
                drag,
                locked: searching || actions.disabled,
              }}
              actions={{
                ...actions,
                onAddChild: parent => {
                  setOpen(parent.id, true);
                  actions.onAddChild(parent);
                },
              }}
            />
          ))}
        </ul>
      )}
    </>
  );
};
