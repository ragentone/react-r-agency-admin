import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopMailPreview } from '../mail.types';

/** Rendered mail with sample values. The iframe has no sandbox permissions, so no scripts run. */
export const ShopMailPreview: React.FC<{ preview: IShopMailPreview }> = ({ preview }) => {
  const { t } = useTranslation('shop');
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-muted-foreground">{t('mails.previewTitle')}</span>
      <p className="font-bold">{preview.subject}</p>
      <p className="text-sm text-muted-foreground">{preview.preheader}</p>
      <iframe
        title={t('mails.previewTitle')}
        sandbox=""
        srcDoc={preview.html}
        className="h-80 w-full rounded-md border border-border/50 bg-white"
      />
    </div>
  );
};
