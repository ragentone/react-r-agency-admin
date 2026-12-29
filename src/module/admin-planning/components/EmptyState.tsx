import { cn } from '@ui/lib/utils';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import React from 'react';

/** shadcn `Empty` with icon; `compact` for columns and sections. */
export const EmptyState: React.FC<{
  icon: React.ElementType;
  title: string;
  text?: string;
  compact?: boolean;
}> = ({ icon: Icon, title, text, compact }) => (
  <Empty className={cn(compact && 'flex-none gap-2 p-4 md:p-4')}>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <Icon aria-hidden />
      </EmptyMedia>
      <EmptyTitle className={cn(compact ? 'text-sm' : 'text-base')}>{title}</EmptyTitle>
      {text && <EmptyDescription>{text}</EmptyDescription>}
    </EmptyHeader>
  </Empty>
);
