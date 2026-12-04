import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopFieldSet } from '../field.types';
import { useFieldSetForm } from '../hooks/use.field.set.form';
import type { ShopFields } from '../hooks/use.shop.fields';
import { ShopFieldSetForm } from './ShopFieldSetForm';

/** Create (`set` = null) or change a field set. Remount (`key`) for a fresh form. */
export const ShopFieldSetDrawer: React.FC<{
  admin: ShopFields;
  set: IShopFieldSet | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, set, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useFieldSetForm(admin, set, () => onOpenChange(false));

  const remove = set && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('fields.deleteTitle')}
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
      title={t(set ? 'fields.edit' : 'fields.add')}
      size="full"
      bodyClassName="px-0 pt-0"
      busy={admin.saving}
      submitLabel={t('save')}
      submitDisabled={!form.values.name.trim()}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <ShopFieldSetForm form={form} />
    </AppFormDrawer>
  );
};
