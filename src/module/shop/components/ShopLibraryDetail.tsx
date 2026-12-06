import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Download, FileText } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { deleteLibraryItems, saveLibraryItem } from '../library.api';
import { formatSize, type IShopLibraryItem, type IShopMediaFolder } from '../library.types';
import { ShopSelect } from './ShopSelect';

/** Detail panel of a Mediathek item: preview, title, alt text, folder, download, delete. */
export const ShopLibraryDetail: React.FC<{
  item: IShopLibraryItem;
  folders: IShopMediaFolder[];
  onClose: () => void;
  onChanged: () => void;
}> = ({ item, folders, onClose, onChanged }) => {
  const { t } = useTranslation('shop');
  const [title, setTitle] = useState(item.title);
  const [alt, setAlt] = useState(item.alt);
  const [folderId, setFolderId] = useState(item.folderId ?? 'root');
  const [busy, setBusy] = useState(false);

  const save = async () => {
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
  };

  const remove = async () => {
    const result = await deleteLibraryItems([item.id]);
    if (!result.ok) return toast.error(t(result.error ?? 'error.unknown'));
    onClose();
    onChanged();
  };

  const folderOptions = [
    { value: 'root', label: t('library.root') },
    ...folders.map(folder => ({ value: folder.id, label: folder.name })),
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted">
        {item.kind === 'image' && (
          <img src={item.url} alt={item.alt} className="size-full object-contain" />
        )}
        {item.kind === 'video' && <video src={item.url} controls={true} className="size-full" />}
        {item.kind === 'document' && (
          <FileText className="size-12 text-muted-foreground" aria-hidden="true" />
        )}
      </div>
      <dl className="grid grid-cols-2 gap-2 text-caption">
        <dt className="text-muted-foreground">{t('library.metaType')}</dt>
        <dd className="truncate text-right">{item.mime}</dd>
        <dt className="text-muted-foreground">{t('library.metaSize')}</dt>
        <dd className="text-right tabular-nums">{formatSize(item.size)}</dd>
      </dl>
      <Field>
        <FieldLabel htmlFor="shop-library-title">{t('library.titleField')}</FieldLabel>
        <Input
          id="shop-library-title"
          size="xl"
          value={title}
          onChange={event => setTitle(event.target.value)}
        />
      </Field>
      {item.kind === 'image' && (
        <Field>
          <FieldLabel htmlFor="shop-library-alt">{t('library.altField')}</FieldLabel>
          <Input
            id="shop-library-alt"
            size="xl"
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
      <div className="flex flex-col gap-2">
        <Button type="button" size="xl" disabled={busy} onClick={() => void save()}>
          {t('save')}
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="xl" asChild={true}>
            <a href={item.url} download={true} target="_blank" rel="noreferrer">
              <Download />
              {t('library.download')}
            </a>
          </Button>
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
        </div>
      </div>
    </div>
  );
};
