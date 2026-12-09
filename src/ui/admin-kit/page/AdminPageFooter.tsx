import { cn } from '@ui/lib/utils';
import React from 'react';

/** Fixed bottom bar of an admin page: main actions in the thumb zone, safe area respected. */
export const AdminPageFooter: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <footer
    data-slot="admin-page-footer"
    className={cn(
      'z-10 flex shrink-0 items-center gap-2 border-t border-border/50 bg-background px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]',
      className
    )}
  >
    {children}
  </footer>
);
