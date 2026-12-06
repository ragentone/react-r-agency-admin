import { AppDrawer } from '@ui/patterns/drawer';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopLibrary } from '../hooks/use.shop.library';
import { folderTrail, type IShopMediaFolder } from '../library.types';
import { ShopCropDrawer } from './ShopCropDrawer';
import { ShopFolderDrawer } from './ShopFolderDrawer';
import { ShopLibraryDetail } from './ShopLibraryDetail';
import { ShopLibraryFolderTree } from './ShopLibraryFolderTree';
import { ShopLibraryGrid } from './ShopLibraryGrid';
import { ShopLibraryToolbar } from './ShopLibraryToolbar';
import { ShopLoadState } from './ShopLoadState';
import { ShopSelect } from './ShopSelect';

type Edit<T> = { value: T | null; open: boolean; key: number };

/** Mediathek in Shopware's layout: folder tree, media tiles, details in a drawer from the right. */
export const ShopLibraryArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const lib = useShopLibrary();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [folder, setFolder] = useState<Edit<IShopMediaFolder>>({
    value: null,
    open: false,
    key: 0,
  });
  const data = lib.data;
  const folders = data?.folders ?? [];
  const trail = folderTrail(folders, lib.folderId);
  const current = trail[trail.length - 1] ?? null;
  const items = data?.items ?? [];
  const selected = items.find(item => item.id === selectedId) ?? null;
  const searching = lib.search.trim() !== '';

  const openFolder = (id: string | null) => {
    lib.setFolderId(id);
    setSelectedId(null);
  };
  const openNewFolder = (value: IShopMediaFolder | null) =>
    setFolder(previous => ({ value, open: true, key: previous.key + 1 }));

  const folderOptions = [
    { value: 'root', label: t('library.root') },
    ...folders.map(item => ({
      value: item.id,
      label: folderTrail(folders, item.id)
        .map(part => part.name)
        .join(' / '),
    })),
  ];

  return (
    <AdminPage slot="admin-shop-media">
      <ShopLibraryToolbar
        lib={lib}
        onNewFolder={() => openNewFolder(null)}
        onEditFolder={current ? () => openNewFolder(current) : null}
      />
      <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <ShopLibraryFolderTree folders={folders} folderId={lib.folderId} onFolder={openFolder} />
        </aside>
        <div className="flex min-w-0 flex-col gap-3">
          <div className="lg:hidden">
            <ShopSelect
              id="shop-library-folder-nav"
              aria-label={t('library.folders')}
              value={lib.folderId ?? 'root'}
              options={folderOptions}
              onChange={value => openFolder(value === 'root' ? null : value)}
            />
          </div>
          <nav
            aria-label={t('library.path')}
            className="flex flex-wrap items-center gap-1 text-caption text-muted-foreground"
          >
            <button
              type="button"
              className="hover:text-foreground"
              onClick={() => openFolder(null)}
            >
              {t('library.root')}
            </button>
            {trail.map(part => (
              <span key={part.id} className="flex items-center gap-1">
                <ChevronRight className="size-3" aria-hidden="true" />
                <button
                  type="button"
                  className="hover:text-foreground"
                  onClick={() => openFolder(part.id)}
                >
                  {part.name}
                </button>
              </span>
            ))}
          </nav>
          <AdminPanel flush={true} className="min-w-0">
            {!data && <ShopLoadState error={lib.error} onRetry={lib.reload} />}
            {data && (
              <ShopLibraryGrid
                items={items}
                folders={folders}
                folderId={lib.folderId}
                trail={trail}
                searching={searching}
                onFolder={openFolder}
                onItem={item => setSelectedId(item.id)}
                selected={id => id === selectedId}
              />
            )}
          </AdminPanel>
        </div>
      </div>
      <AppDrawer
        open={selected !== null}
        onOpenChange={next => !next && setSelectedId(null)}
        direction="right"
        title={selected ? selected.title || t(`library.kind.${selected.kind}`) : ''}
        hideFooter={true}
      >
        {selected && (
          <ShopLibraryDetail
            key={selected.id}
            item={selected}
            folders={folders}
            onClose={() => setSelectedId(null)}
            onChanged={lib.reload}
          />
        )}
      </AppDrawer>
      <ShopCropDrawer upload={lib.image} />
      <ShopFolderDrawer
        key={folder.key}
        folder={folder.value}
        folders={folders}
        open={folder.open}
        onOpenChange={next => setFolder(previous => ({ ...previous, open: next }))}
        onChanged={lib.reload}
      />
    </AdminPage>
  );
};
