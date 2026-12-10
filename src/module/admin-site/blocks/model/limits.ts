/** Same limits as the backend. */
export const SITE_PAGE_BLOCKS_MAX = 60;
export const SITE_PAGE_FAQ_MAX = 40;
export const SITE_PAGE_CARDS_MAX = 12;
export const SITE_PAGE_STATS_MAX = 6;
export const SITE_PAGE_STEPS_MAX = 10;
export const SITE_PAGE_TABS_MAX = 8;
export const SITE_PAGE_TABLE_COLUMNS_MAX = 6;
export const SITE_PAGE_TABLE_ROWS_MAX = 50;
export const SITE_PAGE_DOWNLOADS_MAX = 20;
export const SITE_PAGE_COLUMNS_MAX = 3;
export const SITE_PAGE_PLANS_MAX = 3;
export const SITE_PAGE_TIMELINE_MAX = 20;
export const SITE_PAGE_CAROUSEL_MAX = 12;

export const TABLE_CELL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] as const;
export type TableCellKey = (typeof TABLE_CELL_KEYS)[number];
