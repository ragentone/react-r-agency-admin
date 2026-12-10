import { cn } from '@ui/lib/utils';
import React from 'react';

interface IAdminListRowProps {
  title: string;
  /** Second line, e.g. status or date. */
  meta?: React.ReactNode;
  /** Right side, before the menu (badge, value). */
  end?: React.ReactNode;
  /** Row action menu (`AdminRowMenu`). Clicks on it do not open the row. */
  menu?: React.ReactNode;
  /** Makes the whole row tappable (click, Enter, Space). */
  onOpen?: () => void;
  className?: string;
}

/** Row for lists that are not tables: title, meta line, end slot and menu. Min. 56 px tall. */
export const AdminListRow: React.FC<IAdminListRowProps> = ({
  title,
  meta,
  end,
  menu,
  onOpen,
  className,
}) => (
  <div
    role={onOpen ? 'button' : undefined}
    tabIndex={onOpen ? 0 : undefined}
    onClick={onOpen}
    onKeyDown={event => {
      if (onOpen && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        onOpen();
      }
    }}
    className={cn(
      'flex min-h-14 items-center gap-3 border-b border-border/50 px-4 py-2 last:border-b-0',
      onOpen && 'cursor-pointer hover:bg-accent focus-visible:bg-accent focus-visible:outline-none',
      className
    )}
  >
    <div className="min-w-0 flex-1">
      <p className="truncate text-body font-bold">{title}</p>
      {meta && <div className="truncate text-caption text-muted-foreground">{meta}</div>}
    </div>
    {end && <div className="shrink-0">{end}</div>}
    {menu && (
      <div
        className="shrink-0"
        onClick={event => event.stopPropagation()}
        onKeyDown={event => event.stopPropagation()}
      >
        {menu}
      </div>
    )}
  </div>
);
