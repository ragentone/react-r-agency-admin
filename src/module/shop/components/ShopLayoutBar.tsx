import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopLayoutAdmin } from '../hooks/use.shop.layout';

/** Publish or throw away the draft. */
export const ShopLayoutBar: React.FC<{ admin: ShopLayoutAdmin }> = ({ admin }) => {
  const { t } = useTranslation('shop');
  const layout = admin.layout;
  if (!layout) return null;
  const standard = admin.categoryId ? 'home.standardCategory' : 'home.standard';
  const status = layout.dirty ? 'home.dirty' : layout.published ? 'home.live' : standard;
  return (
    <div className="flex flex-col gap-2">
      <p aria-live="polite" className="text-caption text-muted-foreground">
        {t(status)}
      </p>
      <Button
        size="xl"
        fullWidth
        disabled={!layout.dirty || admin.saving}
        onClick={() => void admin.publish()}
      >
        {t('home.publish')}
      </Button>
      {layout.dirty && layout.published && (
        <ConfirmPopoverButton
          type="button"
          variant="outline"
          size="xl"
          side="top"
          confirmVariant="destructive"
          title={t('home.discardTitle')}
          confirmLabel={t('home.discard')}
          onConfirm={() => admin.discard()}
        >
          {t('home.discard')}
        </ConfirmPopoverButton>
      )}
    </div>
  );
};
