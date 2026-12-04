import React from 'react';

import type { ShopDropZone } from '../category.drop';

/** Line that shows where the dragged category will land ("inside" marks the row instead). */
export const ShopDropLine: React.FC<{ zone: ShopDropZone | null }> = ({ zone }) =>
  zone && zone !== 'inside' ? (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-2 h-0.5 rounded-full bg-foreground ${zone === 'before' ? 'top-0' : 'bottom-0'} ${zone === 'first' ? 'left-8' : ''}`}
    />
  ) : null;
