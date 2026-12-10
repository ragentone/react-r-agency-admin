import { ImageCropperDialog } from '@core/media/image-cropper';
import type { CroppedImageResult } from '@core/media/image-cropper/types';
import { compressPageImage } from '@core/media/utils';
import { AdminFileUpload, AdminSection } from '@ui/admin-kit';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { toCircleLogo } from '../utils/circle.logo';

/**
 * Current logo and a drop zone. Workflow: select → compress → crop (circle) → upload.
 * The result is only handed to `onPick`; the page uploads it when the form is saved.
 */
export const BrandLogoField: React.FC<{
  logoUrl: string | null;
  /** Cropped logo waiting for save. */
  pending: File | null;
  busy: boolean;
  onPick: (file: File) => void;
  onError: (message: string) => void;
}> = ({ logoUrl, pending, busy, onPick, onError }) => {
  const { t } = useTranslation('admin-frontend');
  const [source, setSource] = useState<File | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!pending) return;
    let active = true;
    const reader = new FileReader();
    reader.onload = () => active && setPreview(String(reader.result));
    reader.readAsDataURL(pending);
    return () => {
      active = false;
    };
  }, [pending]);
  const shown = (pending && preview) || logoUrl;

  const select = async (file: File) => {
    setPreparing(true);
    try {
      setSource(await compressPageImage(file));
    } finally {
      setPreparing(false);
    }
  };

  const crop = async (result: CroppedImageResult) => {
    try {
      onPick(await toCircleLogo(result.blob));
    } catch {
      onError(t('errors.logo_prepare'));
    } finally {
      setSource(null);
    }
  };

  return (
    <AdminSection title={t('logo.label')} description={pending ? t('logo.pending') : undefined}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {shown ? (
          <img src={shown} alt="" className="size-20 shrink-0 rounded-full object-cover" />
        ) : (
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-secondary text-center text-caption text-muted-foreground">
            {t('logo.none')}
          </div>
        )}
        <div className="min-w-0 w-full flex-1">
          <AdminFileUpload
            disabled={busy || preparing}
            maxFiles={1}
            accept={{
              'image/png': ['.png'],
              'image/jpeg': ['.jpg', '.jpeg'],
              'image/webp': ['.webp'],
            }}
            hint={t('logo.hint')}
            onFilesChange={files => files[0] && void select(files[0])}
          />
        </div>
      </div>
      {source && (
        <ImageCropperDialog
          open
          onOpenChange={open => !open && setSource(null)}
          image={source}
          shape="circle"
          aspectRatio={1}
          showAspectRatioSelector={false}
          outputMimeType="image/png"
          fileName="brand-logo.png"
          title={t('logo.cropTitle')}
          description={t('logo.cropDescription')}
          applyLabel={t('logo.cropApply')}
          onCropComplete={result => void crop(result)}
          onCancel={() => setSource(null)}
        />
      )}
    </AdminSection>
  );
};
