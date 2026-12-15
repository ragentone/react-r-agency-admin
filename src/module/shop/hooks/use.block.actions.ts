import { useState } from 'react';

import { newBlock } from '../block.defaults';
import type { IShopBlock, ShopBlockType } from '../block.types';
import type { ShopBlockAction } from '../components/ShopBlockRow';
import type { ShopLayoutAdmin } from './use.shop.layout';

/** Drawers of the editor and the entries of the "…" menu. */
export const useBlockActions = (admin: ShopLayoutAdmin) => {
  const [picking, setPicking] = useState(false);
  const [edit, setEdit] = useState<{ block: IShopBlock; open: boolean; key: number } | null>(null);

  const open = (block: IShopBlock) =>
    setEdit(previous => ({ block, open: true, key: (previous?.key ?? 0) + 1 }));

  const add = (type: ShopBlockType) => {
    setPicking(false);
    // Let the type drawer close before the editor opens.
    window.setTimeout(() => open(newBlock(type)), 250);
  };

  const run = (index: number, action: ShopBlockAction) => {
    const next = [...(admin.layout?.blocks ?? [])];
    const block = next[index];
    if (!block) return;
    if (action === 'delete') next.splice(index, 1);
    else if (action === 'copy') next.splice(index + 1, 0, { ...block, id: crypto.randomUUID() });
    else if (action === 'toggle') next[index] = { ...block, active: !block.active };
    else {
      next.splice(index, 1);
      next.splice(index + (action === 'up' ? -1 : 1), 0, block);
    }
    void admin.change(next);
  };

  return {
    picking,
    setPicking,
    edit,
    open,
    add,
    run,
    setOpen: (value: boolean) => setEdit(previous => previous && { ...previous, open: value }),
  };
};
