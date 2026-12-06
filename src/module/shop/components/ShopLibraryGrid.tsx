import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopLibraryItem, IShopMediaFolder } from '../library.types';
import { ShopLibraryTile } from './ShopLibraryTile';

const folderTile =
  'group flex w-full flex-col gap-2 rounded-xl p-1 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none';
const folderArt =
  'flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted';

/** Folders and items as tiles (Shopware). A search lists the items of all folders. */
export const ShopLibraryGrid: React.FC<{
  items: IShopLibraryItem[];
  folders: IShopMediaFolder[];
  folderId: string | null;
  trail: IShopMediaFolder[];
  searching: boolean;
  onFolder: (id: string | null) => void;
  onItem: (item: IShopLibraryItem) => void;
  /** Marks picked or open items. */
  selected?: (id: string) => boolean;
}> = ({ items, folders, folderId, trail, searching, onFolder, onItem, selected }) => {
  const { t } = useTranslation('shop');
  const parent = trail.length > 1 ? trail[trail.length - 2] : null;
  const subfolders = searching ? [] : folders.filter(folder => folder.parentId === folderId);
  const back = folderId !== null && !searching;

  if (!items.length && !subfolders.length && !back) {
    return (
      <Empty className="border-0">
        <EmptyHeader>
          <EmptyTitle>{t('library.emptyTitle')}</EmptyTitle>
          <EmptyDescription>{t('library.emptyText')}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <ul className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8">
      {back && (
        <li>
          <button type="button" className={folderTile} onClick={() => onFolder(parent?.id ?? null)}>
            <span className={folderArt}>
              <ArrowLeft className="size-10 text-muted-foreground" aria-hidden="true" />
            </span>
            <span className="truncate px-1 text-sm font-bold">
              {parent?.name ?? t('library.root')}
            </span>
            <span className="px-1 text-caption text-muted-foreground">{t('library.back')}</span>
          </button>
        </li>
      )}
      {subfolders.map(folder => (
        <li key={folder.id}>
          <button type="button" className={folderTile} onClick={() => onFolder(folder.id)}>
            <span className={folderArt}>
              <FolderOpen className="size-10 text-muted-foreground" aria-hidden="true" />
            </span>
            <span className="truncate px-1 text-sm font-bold">{folder.name}</span>
            <span className="px-1 text-caption text-muted-foreground">
              {t('library.folderLabel')}
            </span>
          </button>
        </li>
      ))}
      {items.map(item => (
        <li key={item.id}>
          <ShopLibraryTile
            item={item}
            selected={selected?.(item.id) ?? false}
            onClick={() => onItem(item)}
          />
        </li>
      ))}
    </ul>
  );
};
