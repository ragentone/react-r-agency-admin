import { cn } from '@ui/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@ui/shad-cn/components/collapsible.tsx';
import { ChevronDown } from 'lucide-react';
import React from 'react';

interface IAdminCollapsibleProps {
  title: string;
  description?: string;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: React.ReactNode;
}

/** One expandable block (e.g. "Erweitert"). The whole header row is the trigger. */
export const AdminCollapsible: React.FC<IAdminCollapsibleProps> = ({
  title,
  description,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}) => (
  <Collapsible
    defaultOpen={defaultOpen}
    onOpenChange={onOpenChange}
    className={cn('overflow-hidden rounded-xl border border-border/50', className)}
  >
    <CollapsibleTrigger className="flex min-h-14 w-full items-center gap-3 rounded-xl px-4 py-2 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring [&[data-panel-open]>svg]:rotate-180">
      <span className="min-w-0 flex-1">
        <span className="block text-body font-bold">{title}</span>
        {description && (
          <span className="block text-caption text-muted-foreground">{description}</span>
        )}
      </span>
      <ChevronDown className="size-4 shrink-0 transition-transform" aria-hidden />
    </CollapsibleTrigger>
    <CollapsibleContent className="px-4 pb-4 text-body">{children}</CollapsibleContent>
  </Collapsible>
);
