import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopVariants } from '../hooks/use.shop.variants';
import { useVariantGroupForm } from '../hooks/use.variant.group.form';
import type { IShopVariantGroup } from '../variant.types';
import { ShopVariantGroupForm } from './ShopVariantGroupForm';

/** Create (`group` = null) or change a property group. Remount (`key`) for a fresh form. */
export const ShopVariantGroupDrawer: React.FC<{
  admin: ShopVariants;
  group: IShopVariantGroup | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, group, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useVariantGroupForm(admin, group, () => onOpenChange(false));

  const remove = group && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('variants.deleteTitle')}
      confirmLabel={t('delete')}
      onConfirm={form.removeGroup}
    >
      {t('delete')}
    </ConfirmPopoverButton>
  );

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(group ? 'variants.edit' : 'variants.add')}
      size="full"
      bodyClassName="px-0 pt-0"
      busy={admin.saving}
      submitLabel={t('save')}
      submitDisabled={!form.name.trim()}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <ShopVariantGroupForm form={form} />
    </AppFormDrawer>
  );
};
