import { cn } from '@ui/lib/utils';
import { Avatar, AvatarFallback } from '@ui/shad-cn/components/avatar.tsx';
import React from 'react';

/** Round avatar with the first letter; without a name an empty dashed circle. */
export const Initials: React.FC<{ name?: string | null; className?: string }> = ({
  name,
  className,
}) => (
  <Avatar className={cn('size-6 shrink-0', className)} title={name ?? undefined}>
    <AvatarFallback
      className={cn(
        'text-xs font-semibold',
        name ? 'bg-foreground text-background' : 'border border-dashed border-border bg-transparent'
      )}
    >
      {name?.slice(0, 1).toUpperCase()}
    </AvatarFallback>
  </Avatar>
);
