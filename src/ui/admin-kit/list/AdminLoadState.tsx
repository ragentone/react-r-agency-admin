import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Skeleton while loading, message with retry after an error. `error` is already translated. */
export const AdminLoadState: React.FC<{
  error: string | null;
  onRetry: () => void;
  rows?: number;
}> = ({ error, onRetry, rows = 4 }) => {
  const { t } = useTranslation('base');
  if (error) {
    return (
      <div role="alert" className="px-8 py-16 text-center">
        <p className="text-body text-muted-foreground">{error}</p>
        <Button className="mt-4" onClick={onRetry}>
          {t('adminKit.retry')}
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-4 p-4" aria-busy="true">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-12 w-full rounded-xl" />
      ))}
    </div>
  );
};
