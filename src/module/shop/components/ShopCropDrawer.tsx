import { ImageCropper } from '@core/media/image-cropper';
import { AppDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopImageUpload } from '../hooks/use.image.upload';

/** Crop / rotate / zoom before saving. Cards and references 1:1, banners 16:9 (`aspect`). */
export const ShopCropDrawer: React.FC<{ upload: ShopImageUpload; aspect?: number }> = ({
  upload,
  aspect = 1,
}) => {
  const { t } = useTranslation('shop');
  const { current } = upload;
  return (
    <AppDrawer
      open={current !== null}
      onOpenChange={open => !open && upload.cancel()}
      title={t('images.crop')}
      size="full"
      hideFooter
      bodyClassName="px-0 pt-0"
    >
      {current && (
        // Dragging the picture must not swipe the drawer away.
        <div data-base-ui-swipe-ignore className="flex h-full flex-col">
          <ImageCropper
            key={`${current.name}-${current.size}-${current.lastModified}`}
            image={current}
            aspectRatio={aspect}
            aspectRatioOptions={[
              { label: aspect === 1 ? '1:1' : '16:9', value: aspect, shape: 'rectangle' },
              { label: t('images.free'), value: null, shape: 'rectangle' },
            ]}
            outputMimeType="image/webp"
            outputQuality={0.88}
            fileName="image.webp"
            applyLabel={t('images.apply')}
            cancelLabel={t('images.skip')}
            className="min-h-0 flex-1 rounded-none border-0"
            containerClassName="h-auto min-h-[240px] flex-1"
            onCancel={upload.skip}
            onCropComplete={result =>
              upload.add(
                result.file ?? new File([result.blob], 'image.webp', { type: result.blob.type })
              )
            }
          />
        </div>
      )}
    </AppDrawer>
  );
};
