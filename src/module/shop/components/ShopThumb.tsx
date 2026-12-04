import { cn } from '@ui/lib/utils';
import { Image as ImageIcon } from 'lucide-react';
import React from 'react';

export const ShopThumb: React.FC<{ url?: string | null; className?: string }> = ({
  url,
  className,
}) => {
  const box = cn('size-14 shrink-0 rounded-lg border border-border/50', className);
  return url ? (
    <img src={url} alt="" loading="lazy" className={cn(box, 'object-cover')} />
  ) : (
    <span className={cn(box, 'flex items-center justify-center text-muted-foreground')}>
      <ImageIcon className="size-5" aria-hidden="true" />
    </span>
  );
};
