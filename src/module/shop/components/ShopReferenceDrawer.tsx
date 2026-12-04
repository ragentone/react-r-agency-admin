import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategory } from '../category.types';
import { useReferenceForm } from '../hooks/use.reference.form';
import type { ShopReferences } from '../hooks/use.shop.references';
import type { IShopReference } from '../reference.types';
import { ShopReferenceForm } from './ShopReferenceForm';

/** Create (`reference` = null) or change a reference. Remount (`key`) for a fresh form. */
export const ShopReferenceDrawer: React.FC<{
  admin: ShopReferences;
  categories: IShopCategory[];
  reference: IShopReference | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, categories, reference, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useReferenceForm(admin, reference, () => onOpenChange(false));

  const remove = reference && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('references.deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={form.remove}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(reference ? 'references.edit' : 'references.add')}
      size="full"
      bodyClassName="px-0 pt-0"
      busy={admin.saving || form.busy}
      submitLabel={t('save')}
      submitDisabled={!form.values.title.trim() || form.uploading}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <ShopReferenceForm form={form} categories={categories} />
    </AppFormDrawer>
  );
};
