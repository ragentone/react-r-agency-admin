import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppFormDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { FileText } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { deleteLibraryItems, saveLibraryItem } from '../library.api';
import type { IShopLibraryItem, IShopMediaFolder } from '../library.types';
import { ShopSelect } from './ShopSelect';

/** Title, alt text and folder of a Mediathek item; the file itself stays. */
export const ShopLibraryDrawer: React.FC<{
  item: IShopLibraryItem | null;
  folders: IShopMediaFolder[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged: () => void;
}> = ({ item, folders, open, onOpenChange, onChanged }) => {
  const { t } = useTranslation('shop');
  const [title, setTitle] = useState(item?.title ?? '');
  const [alt, setAlt] = useState(item?.alt ?? '');
  const [folderId, setFolderId] = useState(item?.folderId ?? 'root');
  const [busy, setBusy] = useState(false);
  if (!item) return null;

  const submit = async () => {
    setBusy(true);
    const result = await saveLibraryItem(item.id, {
      title: title.trim(),
      alt: alt.trim(),
      folderId: folderId === 'root' ? null : folderId,
    });
    setBusy(false);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    toast.success(t('library.saved'));
    onChanged();
    onOpenChange(false);
  };

  const remove = async () => {
    const result = await deleteLibraryItems([item.id]);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    onChanged();
    onOpenChange(false);
  };

  const folderOptions = [
    { value: 'root', label: t('library.root') },
    ...folders.map(folder => ({ value: folder.id, label: folder.name })),
  ];

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('library.drawerTitle')}
      size="full"
      bodyClassName="flex flex-col gap-6"
      busy={busy}
      submitLabel={t('save')}
      secondaryAction={
        <ConfirmPopoverButton
          type="button"
          variant="outline"
          size="xl"
          side="top"
          confirmVariant="destructive"
          title={t('library.deleteTitle')}
          confirmLabel={t('delete')}
          onConfirm={() => void remove()}
        >
          {t('delete')}
        </ConfirmPopoverButton>
      }
      onSubmit={() => void submit()}
    >
      <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border/50 bg-muted">
        {item.kind === 'image' && (
          <img src={item.url} alt={item.alt} className="max-h-80 w-full object-contain" />
        )}
        {item.kind === 'video' && (
          <video src={item.url} controls={true} className="max-h-80 w-full" />
        )}
        {item.kind === 'document' && (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 p-6 text-body font-bold"
          >
            <FileText className="size-6" aria-hidden="true" />
            {t('library.openFile')}
          </a>
        )}
      </div>
      <p className="text-caption text-muted-foreground">
        {t(`library.kind.${item.kind}`)} · {item.mime}
      </p>
      <Field>
        <FieldLabel htmlFor="shop-library-title">{t('library.titleField')}</FieldLabel>
        <Input
          size="xl"
          id="shop-library-title"
          value={title}
          onChange={event => setTitle(event.target.value)}
        />
      </Field>
      {item.kind === 'image' && (
        <Field>
          <FieldLabel htmlFor="shop-library-alt">{t('library.altField')}</FieldLabel>
          <Input
            size="xl"
            id="shop-library-alt"
            value={alt}
            onChange={event => setAlt(event.target.value)}
          />
        </Field>
      )}
      <ShopSelect
        id="shop-library-folder"
        label={t('library.folderField')}
        value={folderId}
        options={folderOptions}
        onChange={setFolderId}
      />
    </AppFormDrawer>
  );
};
