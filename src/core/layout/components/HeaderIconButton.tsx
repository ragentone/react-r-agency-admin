import { cn } from '@ui/lib';
import React from 'react';

interface IHeaderIconButtonProps {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  /** Number (count, 99+) or `true` (dot) in the top right corner. */
  badge?: number | boolean;
  active?: boolean;
}

/** Round icon button for the controls in the page header (44 px touch target). */
export const HeaderIconButton: React.FC<IHeaderIconButtonProps> = ({
  label,
  icon: Icon,
  onClick,
  badge,
  active,
}) => {
  const count = typeof badge === 'number' && badge > 0 ? (badge > 99 ? '99+' : String(badge)) : '';
  const showBadge = badge === true || count !== '';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={active}
      className={cn(
        'relative flex size-11 shrink-0 items-center justify-center rounded-full text-foreground outline-none transition-[background-color,transform] hover:bg-foreground/6 active:scale-95 focus-visible:ring-2 focus-visible:ring-ring/50 [-webkit-tap-highlight-color:transparent]',
        active && 'bg-foreground/8'
      )}
    >
      <Icon className="size-5.5" />
      {showBadge && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-0.5 right-0.5 grid place-items-center rounded-full bg-[#f4212e] font-bold text-white ring-2 ring-background',
            count ? 'h-4 min-w-4 px-1 text-[10px] leading-none tabular-nums' : 'size-2.5'
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
};
