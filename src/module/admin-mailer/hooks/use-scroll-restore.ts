import { type RefObject, useEffect } from 'react';

/** Nearest ancestor that scrolls vertically (the page's scroll area). */
const findScrollArea = (el: HTMLElement | null): HTMLElement | null => {
  for (let node = el?.parentElement ?? null; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
  }
  return null;
};

/**
 * Remembers the scroll position of the scroll area around `ref` under `key` (session only)
 * and restores it once `ready` is true, so a page left and re-entered keeps its place.
 */
export const useScrollRestore = (ref: RefObject<HTMLElement | null>, key: string, ready: boolean) => {
  useEffect(() => {
    if (!ready) return;
    const area = findScrollArea(ref.current);
    if (!area) return;
    try {
      const saved = Number(sessionStorage.getItem(key));
      if (saved > 0) requestAnimationFrame(() => (area.scrollTop = saved));
    } catch {
      // restore is a convenience only
    }
    const save = () => {
      try {
        sessionStorage.setItem(key, String(area.scrollTop));
      } catch {
        // per-session convenience only
      }
    };
    area.addEventListener('scroll', save, { passive: true });
    return () => area.removeEventListener('scroll', save);
  }, [ref, key, ready]);
};
