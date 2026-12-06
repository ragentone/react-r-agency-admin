import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { deleteFolder, saveFolder } from '../library.api';
import type { IShopMediaFolder } from '../library.types';
import { ShopSelect } from './ShopSelect';

/** Create (`folder` = null) or change a Mediathek folder. */
export const ShopFolderDrawer: React.FC<{
  folder: IShopMediaFolder | null;
  folders: IShopMediaFolder[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ folder, folders, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [name, setName] = useState(folder?.name ?? '');
  const [parentId, setParentId] = useState(folder?.parentId ?? 'root');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    const result = await saveFolder(folder?.id ?? null, {
      name: name.trim(),
      parentId: parentId === 'root' ? null : parentId,
    });
    setBusy(false);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    toast.success(t('library.folderSaved'));
    onChanged();
    onOpenChange(false);
  };

  const remove = async () => {
    if (!folder) return;
    const result = await deleteFolder(folder.id);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    toast.success(t('library.folderDeleted'));
    onChanged();
    onOpenChange(false);
  };

  const parents = [
    { value: 'root', label: t('library.root') },
    ...folders
      .filter(item => item.id !== folder?.id)
      .map(item => ({ value: item.id, label: item.name })),
  ];

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(folder ? 'library.folderEdit' : 'library.folderAdd')}
      size="full"
      bodyClassName="flex flex-col gap-6"
      busy={busy}
      submitLabel={t('save')}
      submitDisabled={!name.trim()}
      secondaryAction={
        folder ? (
          <ConfirmPopoverButton
            type="button"
            variant="outline"
            size="xl"
            side="top"
            confirmVariant="destructive"
            title={t('library.folderDeleteTitle')}
            confirmLabel={t('delete')}
            onConfirm={() => void remove()}
          >
            {t('delete')}
          </ConfirmPopoverButton>
        ) : undefined
      }
      onSubmit={() => void submit()}
    >
      <Field>
        <FieldLabel htmlFor="shop-folder-name">{t('library.folderName')}</FieldLabel>
        <Input
          size="xl"
          id="shop-folder-name"
          value={name}
          onChange={event => setName(event.target.value)}
        />
      </Field>
      <ShopSelect
        id="shop-folder-parent"
        label={t('library.folderParent')}
        value={parentId}
        options={parents}
        onChange={setParentId}
      />
    </AppFormDrawer>
  );
};
