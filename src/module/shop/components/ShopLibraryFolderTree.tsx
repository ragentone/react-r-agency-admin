import { ChevronRight, FolderOpen } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { folderTrail, type IShopMediaFolder } from '../library.types';

/** Folder tree on the left (Shopware): root `Mediathek`, subfolders open on the way to the current one. */
export const ShopLibraryFolderTree: React.FC<{
  folders: IShopMediaFolder[];
  folderId: string | null;
  onFolder: (id: string | null) => void;
}> = ({ folders, folderId, onFolder }) => {
  const { t } = useTranslation('shop');
  const [opened, setOpened] = useState<string[]>([]);
  const onTrail = folderTrail(folders, folderId).map(folder => folder.id);
  const isOpen = (id: string) => opened.includes(id) || onTrail.includes(id);
  const toggle = (id: string) =>
    setOpened(previous =>
      previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]
    );
  const rowClass = (active: boolean) =>
    `flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left text-sm transition-colors hover:bg-accent/50 ${active ? 'bg-accent font-bold' : ''}`;

  const level = (parentId: string | null, depth: number): React.ReactNode =>
    folders
      .filter(folder => folder.parentId === parentId)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(folder => {
        const children = folders.some(item => item.parentId === folder.id);
        const open = isOpen(folder.id);
        return (
          <li key={folder.id}>
            <div className="flex items-center gap-1" style={{ paddingLeft: `${depth * 12}px` }}>
              {children ? (
                <button
                  type="button"
                  aria-label={t(open ? 'library.collapse' : 'library.expand')}
                  onClick={() => toggle(folder.id)}
                  className="flex size-7 shrink-0 items-center justify-center rounded-lg hover:bg-accent/50"
                >
                  <ChevronRight
                    className={`size-4 transition-transform ${open ? 'rotate-90' : ''}`}
                  />
                </button>
              ) : (
                <span className="size-7 shrink-0" aria-hidden="true" />
              )}
              <button
                type="button"
                aria-current={folder.id === folderId ? 'true' : undefined}
                onClick={() => onFolder(folder.id)}
                className={rowClass(folder.id === folderId)}
              >
                <FolderOpen className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">{folder.name}</span>
              </button>
            </div>
            {open && children && <ul>{level(folder.id, depth + 1)}</ul>}
          </li>
        );
      });

  return (
    <nav aria-label={t('library.folders')} className="flex flex-col gap-1">
      <button
        type="button"
        aria-current={folderId === null ? 'true' : undefined}
        onClick={() => onFolder(null)}
        className={rowClass(folderId === null)}
      >
        <FolderOpen className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="truncate">{t('library.root')}</span>
      </button>
      <ul>{level(null, 0)}</ul>
    </nav>
  );
};
