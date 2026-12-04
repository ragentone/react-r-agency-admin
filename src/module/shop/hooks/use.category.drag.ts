import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { dropTarget, type IShopDrop, type ShopDropZone } from '../category.drop';
import type { IShopCategory } from '../category.types';
import { scrollAtEdge } from './drag.scroll';

interface IDragState {
  id: string;
  over: { id: string; zone: ShopDropZone; drop: IShopDrop } | null;
}

const zoneAt = (row: HTMLElement, y: number): ShopDropZone => {
  const rect = row.getBoundingClientRect();
  const part = (y - rect.top) / rect.height;
  if (part < 0.3) return 'before';
  if (part <= 0.7) return 'inside';
  return row.dataset.open === 'true' ? 'first' : 'after';
};

/** Drag and drop with pointer events, so it works with mouse, pen and finger. */
export const useCategoryDrag = (
  categories: IShopCategory[],
  onPlace: (id: string, drop: IShopDrop) => void
) => {
  const [state, setState] = useState<IDragState | null>(null);
  const latest = useRef<IDragState | null>(null);
  const update = (next: IDragState | null) => {
    latest.current = next;
    setState(next);
  };

  useEffect(() => {
    if (!state?.id) return;
    const cancel = (event: KeyboardEvent) => {
      if (event.key === 'Escape') update(null);
    };
    window.addEventListener('keydown', cancel);
    return () => window.removeEventListener('keydown', cancel);
  }, [state?.id]);

  const handle = (id: string) => ({
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      update({ id, over: null });
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (latest.current?.id !== id) return;
      scrollAtEdge(event.currentTarget, event.clientY);
      const row = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest<HTMLElement>('[data-category-row]');
      const overId = row?.dataset.categoryRow;
      if (!row || !overId) return update({ id, over: null });
      const zone = zoneAt(row, event.clientY);
      const drop = dropTarget(categories, id, overId, zone);
      update({ id, over: drop ? { id: overId, zone, drop } : null });
    },
    onPointerUp: () => {
      const current = latest.current;
      update(null);
      if (current?.over) onPlace(current.id, current.over.drop);
    },
    onPointerCancel: () => update(null),
  });

  return {
    dragId: state?.id ?? null,
    zoneOf: (id: string) => (state?.over?.id === id ? state.over.zone : null),
    handle,
  };
};

export type CategoryDrag = ReturnType<typeof useCategoryDrag>;
