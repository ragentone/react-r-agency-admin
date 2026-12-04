import { discardShopImages, uploadShopImage } from './image.api';
import type { IShopImage, ShopImageRef } from './image.types';
import type { IShopResult } from './types';

/**
 * Uploads the new images right before `save` and removes them again if anything fails, so
 * nothing unused stays on the server. The local files are kept for another try.
 */
export const saveWithImages = async <T>(
  refType: ShopImageRef,
  images: IShopImage[],
  save: (images: IShopImage[]) => Promise<IShopResult<T>>
): Promise<IShopResult<T>> => {
  const uploaded: string[] = [];
  const ready: IShopImage[] = [];
  let result: IShopResult<T> | null = null;
  try {
    for (const { file, ...image } of images) {
      if (!file) {
        ready.push(image);
        continue;
      }
      const upload = await uploadShopImage(file, refType);
      if (!upload.data) {
        result = { ok: false, error: upload.error, field: 'images' };
        return result;
      }
      uploaded.push(upload.data.id);
      ready.push({ ...upload.data, alt: image.alt });
    }
    result = await save(ready);
    return result;
  } finally {
    if (!result?.ok && uploaded.length) await discardShopImages(uploaded);
  }
};
