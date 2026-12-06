import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Copy } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm, useItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import type { IShopItemSummary } from '../item.types';
import { ShopItemForm } from './ShopItemForm';
import { ShopLoadState } from './ShopLoadState';
import { ShopPickingContext } from './ShopPickingContext';

export const ShopItemEditorDrawer: React.FC<{
  editor: ReturnType<typeof useItemForm>;
  item: IShopItemSummary | null;
  meta: IShopItemMeta;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** New articles: back to the type choice. */
  onBack?: () => void;
}> = ({ editor, item, meta, open, onOpenChange, onBack }) => {
  const { t } = useTranslation('shop');
  const { form } = editor;
  // Mediathek picker open → this drawer is locked (see ShopPickingContext).
  const [picking, setPicking] = useState(false);
  const kind = form ? t(`items.types.${form.type}`) : '';

  const actions = item && form && (
    <>
      <ConfirmPopoverButton
        type="button"
        variant="outline"
        size="xl"
        side="top"
        confirmVariant="destructive"
        title={t('items.deleteTitle')}
        confirmLabel={t('delete')}
        onConfirm={editor.remove}
      >
        {t('delete')}
      </ConfirmPopoverButton>
      <ConfirmPopoverButton
        type="button"
        variant="outline"
        size="icon-xl"
        side="top"
        className="border-border/50"
        aria-label={t('items.duplicate')}
        title={t('items.duplicateTitle')}
        confirmLabel={t('items.duplicate')}
        disabled={editor.busy || editor.upload.busy}
        onConfirm={editor.duplicate}
      >
        <Copy />
      </ConfirmPopoverButton>
    </>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      onBack={onBack}
      title={item ? [item.number, kind].filter(Boolean).join(' · ') : kind}
      size="full"
      wide
      bodyClassName="px-0 pt-0"
      busy={editor.busy}
      locked={picking}
      submitLabel={form ? t('save') : undefined}
      submitDisabled={!form?.title.trim() || editor.upload.busy}
      secondaryAction={actions || undefined}
      onSubmit={() => void editor.submit()}
    >
      {form ? (
        <ShopPickingContext.Provider value={setPicking}>
          <ShopItemForm
            editor={{ ...editor, form } as ItemForm}
            meta={meta}
            itemId={item?.id ?? null}
          />
        </ShopPickingContext.Provider>
      ) : (
        <ShopLoadState error={editor.loadError} onRetry={editor.reload} />
      )}
    </AppFormDrawer>
  );
};
