import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { listLibrary, uploadLibraryFile } from '../library.api';
import {
  type IShopLibraryItem,
  type IShopMediaFolder,
  kindOfFile,
  SHOP_LIBRARY_MAX_SIZE,
  type ShopLibraryKind,
} from '../library.types';
import { useImageUpload } from './use.image.upload';
import { useDebounced } from './use.shop.debounce';

export type LibraryKindFilter = ShopLibraryKind | 'all';

/** Mediathek list: folder, kind and search. Uploads go into the open folder. `flat` lists all folders (picker). */
export const useShopLibrary = (options: { flat?: boolean } = {}) => {
  const flat = options.flat === true;
  const { t } = useTranslation('shop');
  const [folderId, setFolderId] = useState<string | null>(null);
  const [kind, setKind] = useState<LibraryKindFilter>('all');
  const [search, setSearch] = useState('');
  const query = useDebounced(search);
  const [data, setData] = useState<{
    items: IShopLibraryItem[];
    folders: IShopMediaFolder[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void listLibrary({
      folderId: flat ? null : folderId,
      kind: kind === 'all' ? null : kind,
      search: query,
      anyFolder: flat,
    }).then(result => {
      if (cancelled) return;
      if (result.ok) {
        setData(result.data);
        setError(null);
      } else {
        setError(result.error ?? 'error.unknown');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [folderId, kind, query, tick, flat]);

  const reload = () => setTick(value => value + 1);

  // Images: select → compress → crop (optional) → upload. The crop drawer lives in the area.
  const image = useImageUpload(async added => {
    if (!added.file) return;
    const result = await uploadLibraryFile(added.file, folderId);
    if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
    reload();
  });

  /** Images go through compress and crop first; PDFs and videos upload right away. */
  const upload = async (files: File[]) => {
    const pictures = files.filter(file => file.type.startsWith('image/'));
    const others = files.filter(file => !file.type.startsWith('image/'));
    if (pictures.length) await image.pick(pictures);
    if (!others.length) return;
    setBusy(true);
    for (const file of others) {
      const fileKind = kindOfFile(file);
      if (!fileKind) {
        toast.error(t('error.image_invalid'));
      } else if (file.size > SHOP_LIBRARY_MAX_SIZE[fileKind]) {
        toast.error(t('error.image_too_large'));
      } else {
        const result = await uploadLibraryFile(file, folderId);
        if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
      }
    }
    setBusy(false);
    reload();
  };

  return {
    folderId,
    setFolderId,
    kind,
    setKind,
    search,
    setSearch,
    data,
    error,
    busy: busy || image.busy,
    upload,
    reload,
    image,
  };
};
