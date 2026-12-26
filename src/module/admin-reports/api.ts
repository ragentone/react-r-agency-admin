import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type {
  IReportListResult,
  IReportResult,
  ReportDecideResult,
  ReportFilter,
  ReportPauseResult,
  ReportStatus,
} from './types';

/* Parsed here instead of codegen `graphql()` (works before Vite saw the new operation). */
const doc = {
  list: parse(`query AdminReportList($status: String, $targetId: ID, $limit: Int, $offset: Int) {
    adminReportList(status: $status, targetId: $targetId, limit: $limit, offset: $offset) {
      success error reports total open
    }
  }`),
  decide: parse(`mutation AdminReportDecide($id: ID!, $status: String!) {
    adminReportDecide(id: $id, status: $status) { success error report }
  }`),
  pause: parse(`mutation AdminReportPause($userId: ID!, $until: String) {
    adminReportPause(userId: $userId, until: $until) { success error pause }
  }`),
  release: parse(`mutation AdminReportRelease($userId: ID!) {
    adminReportRelease(userId: $userId) { success error pause }
  }`),
};

/** Runs an operation and returns the named result field; errors become `success: false`. */
const run = async <T extends IReportResult>(
  kind: 'query' | 'mutation',
  document: unknown,
  field: string,
  variables: Record<string, unknown>
): Promise<T> => {
  try {
    const client = getMeshClient().graphql();
    const response = (await (kind === 'query'
      ? client.query({ query: document as never, variables, fetchPolicy: 'no-cache' })
      : client.mutate({ mutation: document as never, variables }))) as {
      data?: Record<string, T | null> | null;
    };
    return response.data?.[field] ?? ({ success: false, error: 'unknown' } as T);
  } catch (error) {
    console.warn('[admin-reports]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

export interface IReportListArgs {
  filter: ReportFilter;
  targetId?: string;
  limit: number;
  offset: number;
}

/** Admin only (`admin:user`, checked in the runtime `shared/report`). */
export const AdminReportsApi = {
  list: ({ filter, targetId, limit, offset }: IReportListArgs) =>
    run<IReportListResult>('query', doc.list, 'adminReportList', {
      status: filter === 'all' ? null : filter,
      targetId: targetId ?? null,
      limit,
      offset,
    }),
  decide: (id: string, status: ReportStatus) =>
    run<ReportDecideResult>('mutation', doc.decide, 'adminReportDecide', { id, status }),
  /** `until: null` = until an admin releases the user. */
  pause: (userId: string, until: string | null) =>
    run<ReportPauseResult>('mutation', doc.pause, 'adminReportPause', { userId, until }),
  release: (userId: string) =>
    run<ReportPauseResult>('mutation', doc.release, 'adminReportRelease', { userId }),
};
