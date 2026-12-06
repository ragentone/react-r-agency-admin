export const SHOP_LIBRARY_KINDS = ['image', 'document', 'video'] as const;
export type ShopLibraryKind = (typeof SHOP_LIBRARY_KINDS)[number];

/** Mime types per kind; the server checks them again. */
export const SHOP_LIBRARY_MIMES: Record<ShopLibraryKind, string[]> = {
  image: ['image/jpeg', 'image/png', 'image/webp'],
  document: ['application/pdf'],
  video: ['video/mp4', 'video/webm'],
};
export const SHOP_LIBRARY_MAX_SIZE: Record<ShopLibraryKind, number> = {
  image: 8 * 1024 * 1024,
  document: 20 * 1024 * 1024,
  video: 200 * 1024 * 1024,
};
export const SHOP_LIBRARY_ACCEPT = Object.values(SHOP_LIBRARY_MIMES).flat().join(',');

export interface IShopLibraryItem {
  id: string;
  kind: ShopLibraryKind;
  url: string;
  title: string;
  alt: string;
  mime: string;
  size: number;
  folderId: string | null;
  createdAt: string;
}

export interface IShopMediaFolder {
  id: string;
  name: string;
  parentId: string | null;
}

export const kindOfFile = (file: File): ShopLibraryKind | null =>
  SHOP_LIBRARY_KINDS.find(kind => SHOP_LIBRARY_MIMES[kind].includes(file.type)) ?? null;

export const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** Names from the top level down to the open folder. */
export const folderTrail = (folders: IShopMediaFolder[], folderId: string | null) => {
  const trail: IShopMediaFolder[] = [];
  let current = folders.find(folder => folder.id === folderId);
  while (current && !trail.includes(current)) {
    trail.unshift(current);
    const parent = current.parentId;
    current = folders.find(folder => folder.id === parent);
  }
  return trail;
};
