import React, { useState } from 'react';

import { useItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import type { IShopItemSummary, ShopItemType } from '../item.types';
import { ShopItemEditorDrawer } from './ShopItemEditorDrawer';
import { ShopItemTypeDrawer } from './ShopItemTypeDrawer';

/**
 * Create (`item` = null) or change an article. Remount (`key`) for a fresh form.
 * New: type drawer, then the editor; the form lives here, so "back" keeps the input.
 */
export const ShopItemDrawer: React.FC<{
  item: IShopItemSummary | null;
  meta: IShopItemMeta;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
  /** Opens the copy in a fresh editor. */
  onDuplicated: (copy: IShopItemSummary) => void;
}> = ({ item, meta, open, onOpenChange, onChanged, onDuplicated }) => {
  const editor = useItemForm(
    item?.id ?? null,
    () => {
      onChanged();
      onOpenChange(false);
    },
    copy => {
      onChanged();
      onDuplicated(copy);
    }
  );
  const [step, setStep] = useState<'type' | 'form'>(item ? 'form' : 'type');

  const pick = (type: ShopItemType) => {
    const standard = meta.channels.filter(channel => channel.isDefault).map(c => c.id);
    editor.start(type, standard);
    setStep('form');
  };

  return (
    <>
      {!item && (
        <ShopItemTypeDrawer
          open={open && step === 'type'}
          onOpenChange={onOpenChange}
          onPick={pick}
        />
      )}
      <ShopItemEditorDrawer
        editor={editor}
        item={item}
        meta={meta}
        open={open && step === 'form'}
        onOpenChange={onOpenChange}
        onBack={item ? undefined : () => setStep('type')}
      />
    </>
  );
};
