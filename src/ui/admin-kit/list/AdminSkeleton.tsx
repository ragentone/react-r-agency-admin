import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IAdminSkeletonProps {
  /** `list` rows, a single `card`, or `form` fields. */
  variant?: 'list' | 'card' | 'form';
  rows?: number;
}

/** Loading placeholder that matches the shape of the content it replaces. */
export const AdminSkeleton: React.FC<IAdminSkeletonProps> = ({ variant = 'list', rows = 5 }) => {
  const { t } = useTranslation('base');
  const items = Array.from({ length: rows }, (_, index) => index);
  return (
    <div role="status" aria-busy="true" aria-label={t('adminKit.loading')}>
      {variant === 'card' && (
        <div className="flex flex-col gap-3 rounded-xl border border-border/50 p-4">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>
      )}
      {variant === 'form' && (
        <div className="flex flex-col gap-4">
          {items.map(index => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          ))}
        </div>
      )}
      {variant === 'list' && (
        <div className="flex flex-col divide-y divide-border/50 rounded-xl border border-border/50">
          {items.map(index => (
            <div key={index} className="flex items-center gap-3 p-3">
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
              <Skeleton className="h-8 w-16" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
