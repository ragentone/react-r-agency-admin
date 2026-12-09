import { cn } from '@ui/lib/utils';
import React from 'react';

const JUSTIFY = { left: 'justify-start', center: 'justify-center', right: 'justify-end' } as const;

/** Fixed bottom bar of an admin page: buttons keep their size, safe area respected. */
export const AdminPageFooter: React.FC<{
  children: React.ReactNode;
  /** Where the buttons sit: `left`, `center` (default) or `right`. */
  align?: keyof typeof JUSTIFY;
  className?: string;
}> = ({ children, align = 'center', className }) => (
  <footer
    data-slot="admin-page-footer"
    className={cn(
      JUSTIFY[align],
      'z-10 flex shrink-0 items-center gap-2 border-t border-border/50 bg-background px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]',
      className
    )}
  >
    {children}
  </footer>
);
