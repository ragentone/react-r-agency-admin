/** Planning and tickets – only `admin:user` (route guard `_admin` + runtime `shared/dev-plan`). */
export const ADMIN_PLANNING_ROUTE = '/admin/plan';
export const ADMIN_PLANNING_ROLES = 'admin:user';

export const PLAN_NOW_MAX = 3;
/** Solved tickets shown in the board column; the list shows all. */
export const BOARD_DONE_MAX = 30;

/** Editor tools of description and activity. Only what the runtime keeps (`dev-plan/html.ts`). */
export const RICH_FEATURES = {
  history: true,
  heading: true,
  bold: true,
  italic: true,
  underline: true,
  strike: true,
  bulletList: true,
  orderedList: true,
  blockquote: true,
  link: true,
  clearFormatting: true,
} as const;
export const RICH_HEADINGS: (1 | 2 | 3)[] = [1, 2, 3];
export const RICH_MAX = 5000;
