import type { CSSProperties } from 'react';

/** Page sizes offered under a list. */
export const ADMIN_PAGE_SIZES = [10, 25, 50, 100] as const;

/** Default page size of every admin list. */
export const ADMIN_DEFAULT_PAGE_SIZE = 25;

/** Wider drawer for the detail view of a list row (tabs, forms). */
export const ADMIN_DETAIL_DRAWER = {
  style: { '--drawer-content-width': 'min(94dvw, 56rem)' } as CSSProperties,
};

/** Narrow detail drawer: forms and short lists (same width as the small drawers). */
export const ADMIN_DETAIL_DRAWER_NARROW = {
  style: { '--drawer-content-width': 'min(94dvw, 28rem)' } as CSSProperties,
};

/** Code drawer: wider than the detail drawer, for source files. */
export const ADMIN_CODE_DRAWER = {
  style: { '--drawer-content-width': 'min(96dvw, 72rem)' } as CSSProperties,
};

/** Page widths: mobile first, the canvas only grows on large screens. */
export const ADMIN_WIDTH = { wide: 1200, base: 1040, narrow: 820 } as const;

/** `classes.scroll` of `RoutePage`: no padding, white like the page. */
export const ADMIN_SCROLL = 'p-0 bg-background';

/** Content width of an `AdminPage`: a token, a number (px) or any CSS width. `full` = no limit. */
export type AdminPageWidth = 'full' | keyof typeof ADMIN_WIDTH | number | (string & {});

/** Max width for the content wrapper; `undefined` for `full`. */
export const adminMaxWidth = (width: AdminPageWidth): string | number | undefined => {
  if (width === 'full') return undefined;
  if (typeof width === 'string' && width in ADMIN_WIDTH) {
    return ADMIN_WIDTH[width as keyof typeof ADMIN_WIDTH];
  }
  return width;
};
