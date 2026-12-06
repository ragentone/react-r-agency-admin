import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopImage } from './image.types';
import type { IShopLibraryItem, IShopMediaFolder, ShopLibraryKind } from './library.types';

const ListQuery = parse(`
  query AdminShopLibraryList($folderId: ID, $kind: String, $search: String, $anyFolder: Boolean) {
    adminShopLibraryList(folderId: $folderId, kind: $kind, search: $search, anyFolder: $anyFolder) { success error items folders }
  }
`);
const CopyMutation = parse(`
  mutation AdminShopLibraryCopy($ids: JSON!, $refType: String!) {
    adminShopLibraryCopy(ids: $ids, refType: $refType) { success error items }
  }
`);
const UploadMutation = parse(`
  mutation AdminShopLibraryUpload($file: [Upload]!, $folderId: ID) {
    adminShopLibraryUpload(file: $file, folderId: $folderId) { success error field item }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopLibrarySave($id: ID!, $values: JSON!) {
    adminShopLibrarySave(id: $id, values: $values) { success error field item }
  }
`);
const RemoveMutation = parse(`
  mutation AdminShopLibraryRemove($ids: JSON!) {
    adminShopLibraryRemove(ids: $ids) { success error }
  }
`);
const FolderSaveMutation = parse(`
  mutation AdminShopFolderSave($id: ID, $values: JSON!) {
    adminShopFolderSave(id: $id, values: $values) { success error field folder }
  }
`);
const FolderRemoveMutation = parse(`
  mutation AdminShopFolderRemove($id: ID!) {
    adminShopFolderRemove(id: $id) { success error }
  }
`);

export interface ILibraryQuery {
  folderId: string | null;
  kind: ShopLibraryKind | null;
  search: string;
  /** Picker: items of all folders, no folder filter. */
  anyFolder?: boolean;
}

export const listLibrary = (query: ILibraryQuery) =>
  run(
    ListQuery,
    'adminShopLibraryList',
    raw => ({
      items: raw.items as IShopLibraryItem[],
      folders: raw.folders as IShopMediaFolder[],
    }),
    { ...query }
  );

/** Unsaved copies for an article: `item` (images) or `file` (PDFs, videos). */
export const copyLibraryItems = (ids: string[], refType: 'item' | 'file' | 'category') =>
  run(CopyMutation, 'adminShopLibraryCopy', raw => raw.items as IShopImage[], { ids, refType });

export const uploadLibraryFile = (file: File, folderId: string | null) =>
  run(UploadMutation, 'adminShopLibraryUpload', raw => raw.item as IShopLibraryItem, {
    file: [file],
    folderId,
  });

export const saveLibraryItem = (
  id: string,
  values: { title: string; alt: string; folderId: string | null }
) => run(SaveMutation, 'adminShopLibrarySave', raw => raw.item as IShopLibraryItem, { id, values });

export const deleteLibraryItems = (ids: string[]) =>
  run(RemoveMutation, 'adminShopLibraryRemove', () => true, { ids });

export const saveFolder = (id: string | null, values: { name: string; parentId: string | null }) =>
  run(FolderSaveMutation, 'adminShopFolderSave', raw => raw.folder as IShopMediaFolder, {
    id,
    values,
  });

export const deleteFolder = (id: string) =>
  run(FolderRemoveMutation, 'adminShopFolderRemove', () => true, { id });
