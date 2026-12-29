/** Same shapes as the runtime (`shared/report/types.ts`). */
export type ReportReason = 'nudity' | 'harassment' | 'minor' | 'spam' | 'other';
export type ReportStatus = 'open' | 'done' | 'dismissed';
export type ReportFilter = ReportStatus | 'all';

/** Paused for meetings with strangers; `until: null` = open end. */
export interface IReportPause {
  until: string | null;
  cause: 'auto_count' | 'auto_minor' | 'admin';
}

export interface IReportPerson {
  id: string;
  alias: string;
  avatarUrl: string | null;
}

export interface IReport {
  id: string;
  reason: ReportReason;
  /** 2 = minor, 1 = nudity, 0 = the rest. */
  priority: number;
  text: string;
  source: 'meet' | 'random' | 'chat';
  status: ReportStatus;
  reportedAt: string;
  decidedAt: string | null;
  /** `null` = account deleted. */
  target: (IReportPerson & { reports: number; pause: IReportPause | null }) | null;
  reporter: (IReportPerson & { sent: number; dismissed: number }) | null;
}

export interface IReportResult {
  success: boolean;
  error?: string | null;
}
export interface IReportListResult extends IReportResult {
  reports?: IReport[];
  total?: number;
  /** All open reports, independent of the filter. */
  open?: number;
}
export type ReportDecideResult = IReportResult & { report?: IReport };
export type ReportPauseResult = IReportResult & { pause?: IReportPause | null };
