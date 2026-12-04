import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopCategory } from '../category.types';
import { useCategoryForm } from '../hooks/use.category.form';
import type { ShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryFields } from './ShopCategoryFields';
import { ShopCategorySeoFields } from './ShopCategorySeoFields';

/** Create (`category` = null) or change a category. Remount (`key`) for a fresh form. */
export const ShopCategoryDrawer: React.FC<{
  admin: ShopCategories;
  category: IShopCategory | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, category, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useCategoryForm(admin, category, () => onOpenChange(false));

  const remove = category && (
    <ConfirmPopoverButton
      type="button"
      variant="outline"
      size="xl"
      side="top"
      confirmVariant="destructive"
      title={t('categories.deleteTitle')}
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
      title={t(category ? 'categories.edit' : 'categories.add')}
      size="full"
      busy={admin.saving || form.busy}
      submitLabel={t('save')}
      submitDisabled={!form.values.name.trim() || form.upload.busy}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <div className="space-y-4 p-4">
        <ShopCategoryFields
          form={form}
          categories={admin.categories ?? []}
          id={category?.id ?? null}
        />
        <ShopCategorySeoFields form={form} />
      </div>
    </AppFormDrawer>
  );
};
