import { ImageCropperDialog } from '@core/media/image-cropper';
import type { CroppedImageResult } from '@core/media/image-cropper/types';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { toScreenshot } from '../utils/image';

const RATIOS = [
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '16:9', value: 16 / 9 },
];

/** Picked file → crop dialog → compressed data URL. Nothing is uploaded here. */
export const useScreenshotCrop = (onReady: (image: string) => void) => {
  const { t } = useTranslation('admin-planning');
  const [source, setSource] = useState<{ file: File; ratio: number } | null>(null);
  const fail = () => toast.error(t('imageFailed'));

  const pick = async (file: File | undefined) => {
    if (!file) return;
    try {
      const bitmap = await createImageBitmap(file);
      setSource({ file, ratio: bitmap.width / bitmap.height });
      bitmap.close();
    } catch {
      fail();
    }
  };

  const apply = async ({ file }: CroppedImageResult) => {
    const image = file ? await toScreenshot(file) : null;
    if (image) onReady(image);
    else fail();
  };

  const dialog = source && (
    <ImageCropperDialog
      open
      onOpenChange={next => !next && setSource(null)}
      image={source.file}
      aspectRatio={source.ratio}
      aspectRatioOptions={[{ label: t('cropOriginal'), value: source.ratio }, ...RATIOS]}
      // Lossless here, so the picture is only compressed once.
      outputMimeType="image/png"
      fileName="screenshot.png"
      onCropComplete={result => void apply(result)}
      onError={fail}
    />
  );

  return { pick, dialog };
};
