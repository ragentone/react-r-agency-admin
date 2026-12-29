/** Same shapes as the runtime (`shared/dev-plan`). */
export const TICKET_STATUS = ['new', 'doing', 'waiting', 'done'] as const;
export const TICKET_KINDS = ['bug', 'wish', 'question', 'task'] as const;
export const TICKET_PRIORITIES = ['low', 'normal', 'high', 'urgent'] as const;
export const DEV_AREAS = ['admin', 'web', 'app', 'runtime', 'mesh'] as const;
export const PLAN_STAGES = ['now', 'planned', 'idea', 'done'] as const;
export const PLAN_KINDS = ['feature', 'bug', 'cleanup'] as const;
export const PLAN_STEPS = ['built', 'tested', 'committed', 'deployed'] as const;
export const PLAN_CHECKS = ['mobile', 'dark', 'runtime', 'account'] as const;

export type TicketStatus = (typeof TICKET_STATUS)[number];
export type TicketPriority = (typeof TICKET_PRIORITIES)[number];
export type PlanStage = (typeof PLAN_STAGES)[number];

export interface IPerson {
  id: string;
  alias: string;
}

export interface ITicket {
  id: string;
  number: number;
  title: string;
  description: string;
  kind: (typeof TICKET_KINDS)[number];
  status: TicketStatus;
  priority: TicketPriority;
  area: string;
  origin: 'admin' | 'user';
  reporter: IPerson | null;
  assignee: IPerson | null;
  page: string;
  appVersion: string;
  device: string;
  locale: string;
  planItemId: string | null;
  /** Main ticket if this one is a duplicate. */
  duplicateOf: string | null;
  hasImage: boolean;
  /** `YYYY-MM-DD` or `''`. */
  dueDate: string;
  commentCount: number;
  openedAt: string;
  changedAt: string;
}

export interface ITicketEntry {
  id: string;
  kind: 'reply' | 'note' | 'status';
  text: string;
  fromReporter: boolean;
  author: string | null;
  at: string;
}

export interface IPlanItem {
  id: string;
  title: string;
  note: string;
  area: (typeof DEV_AREAS)[number];
  kind: (typeof PLAN_KINDS)[number];
  stage: PlanStage;
  built: boolean;
  tested: boolean;
  committed: boolean;
  deployed: boolean;
  checks: string[];
  deployNote: string;
  changedAt: string;
}

export interface IResult {
  success: boolean;
  error?: string;
}
export interface ITicketListResult extends IResult {
  tickets?: ITicket[];
  admins?: IPerson[];
}
export interface ITicketResult extends IResult {
  ticket?: ITicket;
  entries?: ITicketEntry[];
  image?: string | null;
}
export interface IPlanListResult extends IResult {
  items?: IPlanItem[];
}
export interface IPlanResult extends IResult {
  item?: IPlanItem;
}
export type Values = Record<string, unknown>;
