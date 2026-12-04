import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopBlock } from '../block.types';
import { useBlockForm } from '../hooks/use.block.form';
import type { ShopLayoutAdmin } from '../hooks/use.shop.layout';
import { ShopBlockFields } from './ShopBlockFields';

/** Edit one block. Remount (`key`) for a fresh form. */
export const ShopBlockDrawer: React.FC<{
  admin: ShopLayoutAdmin;
  block: IShopBlock;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, block, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useBlockForm(admin, block, () => onOpenChange(false));
  const blocks = admin.layout?.blocks ?? [];
  const known = blocks.some(item => item.id === block.id);

  const remove = known && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('home.deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={async () => {
        await admin.change(blocks.filter(item => item.id !== block.id));
        onOpenChange(false);
      }}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(`home.types.${block.type}`)}
      size="full"
      busy={admin.saving || form.busy}
      submitLabel={t('home.apply')}
      submitDisabled={form.upload.busy}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <ShopBlockFields form={form} categories={admin.categories} />
    </AppFormDrawer>
  );
};
