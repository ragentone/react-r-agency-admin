import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@ui/shad-cn/components/collapsible.tsx';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopVariantGroup } from '../variant.types';

/** Tree of property groups: each group opens to its options, ticked = offered by the article. */
export const ShopVariantTree: React.FC<{
  groups: IShopVariantGroup[];
  selected: string[];
  busy: boolean;
  onToggle: (optionId: string) => void;
}> = ({ groups, selected, busy, onToggle }) => {
  const { t } = useTranslation('shop');
  // Groups start open; a collapsed id is stored here.
  const [closed, setClosed] = useState<Set<string>>(() => new Set());

  const setOpen = (id: string, open: boolean) =>
    setClosed(previous => {
      const next = new Set(previous);
      if (open) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className="rounded-lg border border-border/50 p-1">
      {groups.map(group => {
        const open = !closed.has(group.id);
        const count = group.options.filter(option => selected.includes(option.id)).length;
        return (
          <li key={group.id}>
            <Collapsible open={open} onOpenChange={next => setOpen(group.id, next)}>
              <CollapsibleTrigger className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left hover:bg-accent/50">
                <ChevronRight
                  className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-90' : ''}`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate text-body font-bold">{group.name}</span>
                <span className="text-caption text-muted-foreground tabular-nums">
                  {t('variants.chosen', { count, total: group.options.length })}
                </span>
              </CollapsibleTrigger>
              <CollapsibleContent className="duration-150 data-[ending-style]:h-0 data-[starting-style]:h-0">
                <ul className="ml-6 border-l border-border/50 py-1 pl-2">
                  {group.options.map(option => {
                    const on = selected.includes(option.id);
                    return (
                      <li key={option.id}>
                        <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-2 hover:bg-accent/50">
                          <Checkbox
                            checked={on}
                            disabled={busy}
                            onCheckedChange={() => onToggle(option.id)}
                          />
                          {option.color && (
                            <span
                              className="size-3 shrink-0 rounded-full border border-border/50"
                              style={{ backgroundColor: option.color }}
                              aria-hidden="true"
                            />
                          )}
                          <span className="truncate">{option.label}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </li>
        );
      })}
    </ul>
  );
};
