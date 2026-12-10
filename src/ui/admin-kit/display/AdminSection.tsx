import { cn } from '@ui/lib/utils';
import React from 'react';

interface IAdminSectionProps {
  title: string;
  description?: string;
  /** Right edge of the heading (button, link). */
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** Unframed block on a page: heading, short text, optional action, then the content. Use `AdminPanel` when the block needs a border. */
export const AdminSection: React.FC<IAdminSectionProps> = ({
  title,
  description,
  action,
  className,
  children,
}) => (
  <section className={cn('flex flex-col gap-3', className)}>
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1">
        <h2 className="text-title font-bold tracking-tight">{title}</h2>
        {description && <p className="text-caption text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
    {children}
  </section>
);
