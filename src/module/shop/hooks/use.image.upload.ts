import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { compressPageImage } from '@module/admin-site/hooks/use.admin.page.image';
import { type IShopImage, SHOP_IMAGE_ACCEPT, SHOP_IMAGE_MAX_SIZE } from '../image.types';

/**
 * Workflow: select → compress → crop, one image after the other. Nothing is uploaded here –
 * that happens on save (`saveWithImages`). Lives in the form hook, so it survives tab changes.
 */
export const useImageUpload = (onAdd: (image: IShopImage) => void) => {
  const { t } = useTranslation('shop');
  const queue = useRef<File[]>([]);
  const previews = useRef<string[]>([]);
  const [current, setCurrent] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  // Free the local previews when the editor goes away.
  useEffect(() => {
    const urls = previews.current;
    return () => urls.splice(0).forEach(url => URL.revokeObjectURL(url));
  }, []);

  const next = () => setCurrent(queue.current.shift() ?? null);

  const pick = async (files: File[]) => {
    const accepted = files.filter(file => SHOP_IMAGE_ACCEPT.split(',').includes(file.type));
    if (accepted.length < files.length) toast.error(t('error.image_invalid'));
    if (!accepted.length) return;
    setBusy(true);
    queue.current = await Promise.all(accepted.map(compressPageImage));
    setBusy(false);
    next();
  };

  /** Takes the cropped file into the form. */
  const add = (file: File) => {
    setCurrent(null);
    if (file.size > SHOP_IMAGE_MAX_SIZE) {
      toast.error(t('error.image_too_large'));
    } else {
      const url = URL.createObjectURL(file);
      previews.current.push(url);
      onAdd({ id: `new:${url}`, url, alt: '', file });
    }
    // Let the drawer close before the next image opens it again.
    window.setTimeout(next, 250);
  };

  return {
    current,
    busy: busy || current !== null,
    pick,
    add,
    skip: () => {
      setCurrent(null);
      window.setTimeout(next, 250);
    },
    cancel: () => {
      queue.current = [];
      setCurrent(null);
    },
  };
};

export type ShopImageUpload = ReturnType<typeof useImageUpload>;
