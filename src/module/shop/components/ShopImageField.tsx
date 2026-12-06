import { Button } from '@ui/shad-cn/components/button.tsx';
import { Spinner } from '@ui/shad-cn/components/spinner.tsx';
import { ImagePlus } from 'lucide-react';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopImageUpload } from '../hooks/use.image.upload';
import { type IShopImage, SHOP_IMAGE_ACCEPT } from '../image.types';
import { ShopCropDrawer } from './ShopCropDrawer';
import { ShopImageRow } from './ShopImageRow';
import { ShopLibraryPick } from './ShopLibraryPick';

/** Images with order, alt text and the upload workflow. The first one is the cover. */
export const ShopImageField: React.FC<{
  images: IShopImage[];
  max: number;
  upload: ShopImageUpload;
  /** Crop ratio (width / height), default 1:1. */
  aspect?: number;
  onChange: (images: IShopImage[]) => void;
  /** Also pick images from the Mediathek (articles, categories). */
  library?: boolean;
  /** Which object the picked images belong to; default article. */
  libraryRef?: 'item' | 'category';
}> = ({ images, max, upload, aspect, onChange, library = false, libraryRef = 'item' }) => {
  const { t } = useTranslation('shop');
  const input = useRef<HTMLInputElement>(null);
  const free = max - images.length;

  const move = (from: number, to: number) => {
    const next = [...images];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <ul>
          {images.map((image, index) => (
            <ShopImageRow
              key={image.id}
              image={image}
              index={index}
              count={images.length}
              onAlt={alt => onChange(images.map(i => (i.id === image.id ? { ...i, alt } : i)))}
              onMove={to => move(index, to)}
              onRemove={() => onChange(images.filter(i => i.id !== image.id))}
            />
          ))}
        </ul>
      )}
      <input
        ref={input}
        type="file"
        accept={SHOP_IMAGE_ACCEPT}
        multiple={max > 1}
        hidden
        onChange={event => {
          const files = [...(event.target.files ?? [])].slice(0, free);
          event.target.value = '';
          void upload.pick(files);
        }}
      />
      {free > 0 && (
        <Button
          type="button"
          variant="outline"
          size="xl"
          fullWidth
          disabled={upload.busy}
          onClick={() => input.current?.click()}
        >
          {upload.busy ? <Spinner className="size-4" /> : <ImagePlus className="size-4" />}
          {t(upload.busy ? 'images.uploading' : 'images.add')}
        </Button>
      )}
      {library && (
        <ShopLibraryPick
          refType={libraryRef}
          kinds={['image']}
          max={free}
          onPick={picked => onChange([...images, ...picked])}
        />
      )}
      <p className="text-caption text-muted-foreground">
        {t(max > 1 ? 'images.hint' : 'images.hintOne', { max })}
      </p>
      <ShopCropDrawer upload={upload} aspect={aspect} />
    </div>
  );
};
