import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Skeleton while loading, message with retry after an error. */
export const ShopLoadState: React.FC<{ error: string | null; onRetry: () => void }> = ({
  error,
  onRetry,
}) => {
  const { t } = useTranslation('shop');
  if (error) {
    return (
      <div role="alert" className="px-8 py-16 text-center">
        <p className="text-body text-muted-foreground">{t(error)}</p>
        <Button className="mt-4 font-bold" onClick={onRetry}>
          {t('retry')}
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-4 p-4" aria-busy="true">
      {[0, 1, 2, 3].map(i => (
        <Skeleton key={i} className="h-12 w-full rounded-xl" />
      ))}
    </div>
  );
};
