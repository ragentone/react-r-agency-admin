import { cn } from '@ui/lib/utils';
import React, { useEffect, useRef } from 'react';

import { adminMaxWidth, type AdminPageWidth } from '../const';
import { useAdminShell } from './admin-shell.context';
import { AdminPageFooter } from './AdminPageFooter';
import { AdminPageHeader, type IAdminPageHeaderProps } from './AdminPageHeader';

interface IAdminPageProps extends Pick<
  IAdminPageHeaderProps,
  'title' | 'description' | 'backLabel' | 'actions'
> {
  /** Back arrow handler. Default: the shell's (browser back, or home without history). */
  onBack?: () => void;
  /**
   * Width of the content, centered. `full` (default) or `wide` (1200), `base` (1040),
   * `narrow` (820), a number (px) or any CSS width. Header and footer stay full width.
   */
  width?: AdminPageWidth;
  /** Fixed bottom bar (main actions). Without it the page has no footer. */
  footer?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  slot?: string;
}

/**
 * Page of the admin: fixed header on top, fixed footer at the bottom (optional), only the
 * content between them scrolls. Full width, white. While it is open the app dock steps aside,
 * so there is exactly one bottom bar. Needs a parent with a height (`RoutePage` without padding).
 */
export const AdminPage: React.FC<IAdminPageProps> = ({
  title,
  description,
  onBack,
  backLabel,
  actions,
  width = 'full',
  footer,
  className,
  children,
  slot = 'admin-page',
}) => {
  const shell = useAdminShell();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => shell.claim?.(), [shell]);

  const goBack = onBack ?? shell.back ?? (() => window.history.back());

  const scrollTop = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollRef.current?.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <div data-slot={slot} className="flex h-full min-h-0 w-full flex-col bg-background">
      <AdminPageHeader
        title={title}
        description={description}
        onBack={goBack}
        backLabel={backLabel}
        actions={actions}
        leading={shell.leading}
        trailing={shell.trailing}
        onTitleClick={scrollTop}
      />
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div
          style={{ maxWidth: adminMaxWidth(width) }}
          className={cn(
            'mx-auto flex w-full flex-col gap-4 p-3 pb-10 sm:p-4 md:gap-6 md:p-6',
            className
          )}
        >
          {children}
        </div>
      </div>
      {footer && <AdminPageFooter>{footer}</AdminPageFooter>}
    </div>
  );
};

/** Heading row inside the content: title and description left, actions right. */
export const AdminHeading: React.FC<{
  title: string;
  description?: string;
  actions?: React.ReactNode;
}> = ({ title, description, actions }) => (
  <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div className="min-w-0">
      <h2 className="truncate text-display font-bold text-foreground">{title}</h2>
      {description && <p className="text-body text-muted-foreground">{description}</p>}
    </div>
    {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
  </header>
);
