import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopImage, ShopImageRef } from './image.types';

const UploadMutation = parse(`
  mutation AdminShopImageUpload($file: [Upload]!, $refType: String!) {
    adminShopImageUpload(file: $file, refType: $refType) { success error field image }
  }
`);

const DiscardMutation = parse(`
  mutation AdminShopImageDiscard($ids: JSON!) {
    adminShopImageDiscard(ids: $ids) { success error }
  }
`);

const image = (raw: IRaw) => raw.image as IShopImage;

export const uploadShopImage = (file: File, refType: ShopImageRef) =>
  run(UploadMutation, 'adminShopImageUpload', image, { file: [file], refType });

/** Removes uploads of a save that failed; the server keeps assigned images. */
export const discardShopImages = (ids: string[]) =>
  run(DiscardMutation, 'adminShopImageDiscard', () => true, { ids });
