import { AdminFileUpload, AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BRAND_LOGO_MAX_MB } from '../const';

/** Current logo and a drop zone; a chosen file is uploaded right away. */
export const BrandLogoField: React.FC<{
  logoUrl: string | null;
  busy: boolean;
  onUpload: (file: File) => void;
}> = ({ logoUrl, busy, onUpload }) => {
  const { t } = useTranslation('admin-frontend');
  return (
    <AdminSection title={t('logo.label')}>
      <div className="flex items-center gap-4">
        {logoUrl ? (
          <img src={logoUrl} alt="" className="size-16 shrink-0 rounded-xl object-contain" />
        ) : (
          <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-secondary text-caption text-muted-foreground">
            {t('logo.none')}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <AdminFileUpload
            disabled={busy}
            maxFiles={1}
            accept={{
              'image/png': ['.png'],
              'image/jpeg': ['.jpg', '.jpeg'],
              'image/webp': ['.webp'],
              'image/svg+xml': ['.svg'],
            }}
            hint={t('logo.hint', { max: BRAND_LOGO_MAX_MB })}
            onFilesChange={files => files[0] && onUpload(files[0])}
          />
        </div>
      </div>
    </AdminSection>
  );
};
