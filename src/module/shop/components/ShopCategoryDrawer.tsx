import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { IShopCategory } from '../category.types';
import { useCategoryForm } from '../hooks/use.category.form';
import type { ShopCategories } from '../hooks/use.shop.categories';
import { ShopCategoryFields } from './ShopCategoryFields';
import { ShopCategorySeoFields } from './ShopCategorySeoFields';

/** Create (`category` = null) or change a category. Remount (`key`) for a fresh form. */
export const ShopCategoryDrawer: React.FC<{
  admin: ShopCategories;
  category: IShopCategory | null;
  /** Preset parent of a new category. */
  parentId?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, category, parentId, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const form = useCategoryForm(admin, category, () => onOpenChange(false), parentId);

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
      bodyClassName="px-0 pt-0"
      busy={admin.saving || form.busy}
      submitLabel={t('save')}
      submitDisabled={!form.values.name.trim() || form.upload.busy}
      secondaryAction={remove || undefined}
      onSubmit={() => void form.submit()}
    >
      <div className="space-y-4 p-3 sm:p-4">
        <AdminPanel title={t('items.cards.basic')} className="overflow-visible">
          <div className="space-y-4">
            <ShopCategoryFields
              form={form}
              categories={admin.categories ?? []}
              id={category?.id ?? null}
            />
          </div>
        </AdminPanel>
        <AdminPanel title={t('categories.seo')}>
          <ShopCategorySeoFields form={form} />
        </AdminPanel>
      </div>
    </AppFormDrawer>
  );
};
