import { Button } from '@ui/shad-cn/components/button.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IAdminBulkBarProps {
  /** Number of selected rows. The bar is hidden at 0. */
  count: number;
  onClear: () => void;
  /** Bulk actions, e.g. `AdminButton`s. */
  children: React.ReactNode;
}

/** Sticky bar at the bottom of a list while rows are selected: count, actions, clear. */
export const AdminBulkBar: React.FC<IAdminBulkBarProps> = ({ count, onClear, children }) => {
  const { t } = useTranslation('base');
  if (count === 0) return null;
  return (
    <div
      role="region"
      aria-label={t('adminKit.bulk.title')}
      className="sticky bottom-0 z-10 flex flex-wrap items-center gap-2 rounded-xl border border-border/50 bg-card p-2"
    >
      <span className="px-2 text-body font-bold">{t('adminKit.bulk.selected', { count })}</span>
      <div className="ml-auto flex flex-wrap items-center gap-2">{children}</div>
      <Button variant="ghost" size="sm" onClick={onClear}>
        {t('adminKit.bulk.clear')}
      </Button>
    </div>
  );
};
