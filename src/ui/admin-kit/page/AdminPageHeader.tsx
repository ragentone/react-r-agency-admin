import { cn } from '@ui/lib/utils';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminButton } from '../form/AdminButton';

export interface IAdminPageHeaderProps {
  title?: string;
  description?: string;
  /** Back arrow, always the first thing in the bar (before the menu). */
  onBack: () => void;
  /** Replaces the default "Back" label. */
  backLabel?: string;
  /** Page actions, right of the title. */
  actions?: React.ReactNode;
  /** Global controls from the shell (menu, avatar | notifications, settings). */
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  /** Tap on the title (scroll to top). */
  onTitleClick?: () => void;
}

/** Fixed top bar of an admin page: 56 px, thin line below, title truncates. */
export const AdminPageHeader: React.FC<IAdminPageHeaderProps> = ({
  title,
  description,
  onBack,
  backLabel,
  actions,
  leading,
  trailing,
  onTitleClick,
}) => {
  const { t } = useTranslation('base');
  const label = backLabel ?? t('adminKit.back');
  return (
    <header
      data-slot="admin-page-header"
      className="z-10 flex min-h-14 shrink-0 items-center gap-1 border-b border-border/50 bg-background px-2"
    >
      <AdminButton variant="ghost" size="icon-lg" aria-label={label} title={label} onClick={onBack}>
        <ArrowLeft className="size-5" />
      </AdminButton>
      {leading}
      <div className={cn('min-w-0 flex-1 px-2', !title && 'hidden')}>
        <h1 className="min-w-0 text-title leading-tight font-bold">
          <button
            type="button"
            onClick={onTitleClick}
            className="block w-full min-w-0 truncate text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {title}
          </button>
        </h1>
        {description && (
          <p className="truncate text-caption leading-tight text-muted-foreground">{description}</p>
        )}
      </div>
      {!title && <div className="flex-1" />}
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      {trailing}
    </header>
  );
};
