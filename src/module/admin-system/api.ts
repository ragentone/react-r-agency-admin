import type { IAuthResult } from '@core/security/types';
import type { IStatsResult } from '@module/admin/stats/api';
import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type {
  IDbDropResult,
  IDbEntity,
  IDbUsageReport,
  ISystemDeployHistory,
  ISystemRelease,
  ISystemRuntimeStatus,
  ISystemStorage,
  SystemDeployApp,
  SystemReleaseBump,
} from './types';

/* Parsed here instead of codegen `graphql()` (works before Vite saw the new operation). */
const DeploysQuery = parse(`
  query AdminSystemDeploys {
    adminSystemDeploys { success error history }
  }
`);
const StorageQuery = parse(`
  query AdminSystemStorage($refresh: Boolean) {
    adminSystemStorage(refresh: $refresh) { success error storage }
  }
`);
const DbUsageQuery = parse(`
  query AdminDbUsageReport {
    adminDbUsageReport { success error report }
  }
`);
const DbEntitiesQuery = parse(`
  query AdminDbUsageEntities {
    adminDbUsageEntities { success error entities }
  }
`);
const DbDropMutation = parse(`
  mutation AdminDbUsageDrop($tables: JSON!, $confirm: String!) {
    adminDbUsageDrop(tables: $tables, confirm: $confirm) { success error results }
  }
`);
const RuntimeStatusQuery = parse(`
  query AdminSystemRuntimeStatus {
    adminSystemRuntimeStatus { success error status }
  }
`);
const RuntimeRestartMutation = parse(`
  mutation AdminSystemRuntimeRestart {
    adminSystemRuntimeRestart { success error }
  }
`);
const RuntimeDeployMutation = parse(`
  mutation AdminSystemRuntimeDeploy {
    adminSystemRuntimeDeploy { success error started }
  }
`);
const BuildLogQuery = parse(`
  query AdminSystemBuildLog($app: String, $offset: Int, $id: String) {
    adminSystemBuildLog(app: $app, offset: $offset, id: $id) {
      success error text offset id reset running
    }
  }
`);
const BuildDeployMutation = parse(`
  mutation AdminSystemBuildDeploy($app: String) {
    adminSystemBuildDeploy(app: $app) { success error started }
  }
`);
const ReleasePlanMutation = parse(`
  mutation AdminSystemReleasePlan(
    $bump: String
    $notes: String
    $required: Boolean
    $app: String
    $buildPath: String
  ) {
    adminSystemReleasePlan(
      bump: $bump
      notes: $notes
      required: $required
      app: $app
      buildPath: $buildPath
    ) {
      success error release
    }
  }
`);

const client = () => getMeshClient().graphql();

const query = async <T extends IStatsResult>(
  doc: unknown,
  field: string,
  variables?: Record<string, unknown>
): Promise<T> => {
  try {
    const response = (await client().query({
      query: doc as never,
      variables,
      fetchPolicy: 'no-cache',
    })) as { data?: Record<string, T | null> };
    return response.data?.[field] ?? ({ success: false, error: 'unknown' } as T);
  } catch (error) {
    console.warn('[admin-system]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/system`). */
export const SystemApi = {
  deploys: () =>
    query<IStatsResult & { history?: ISystemDeployHistory }>(DeploysQuery, 'adminSystemDeploys'),
  dbEntities: () =>
    query<IStatsResult & { entities?: IDbEntity[] }>(DbEntitiesQuery, 'adminDbUsageEntities'),
  dbUsage: () =>
    query<IStatsResult & { report?: IDbUsageReport }>(DbUsageQuery, 'adminDbUsageReport'),
  /** Backs up and drops unused tables. Needs sudo: wrap in `withSudo`. */
  dbDrop: async (
    tables: string[],
    confirm: string
  ): Promise<IAuthResult & { results?: IDbDropResult[] }> => {
    type Result = IAuthResult & { results?: IDbDropResult[] };
    const failed = { success: false, error: 'unknown' } as unknown as Result;
    try {
      const response = (await client().mutate({
        mutation: DbDropMutation as never,
        variables: { tables, confirm },
      })) as { data?: { adminDbUsageDrop?: Result } };
      return response.data?.adminDbUsageDrop ?? failed;
    } catch (error) {
      console.warn('[admin-system]', (error as Error)?.message);
      return failed;
    }
  },
  runtimeStatus: () =>
    query<IStatsResult & { status?: ISystemRuntimeStatus }>(
      RuntimeStatusQuery,
      'adminSystemRuntimeStatus'
    ),
  /** Needs sudo: wrap in `withSudo`. */
  runtimeRestart: async (): Promise<IAuthResult> => {
    const failed = { success: false, error: 'unknown' } as unknown as IAuthResult;
    try {
      const response = (await client().mutate({
        mutation: RuntimeRestartMutation as never,
      })) as { data?: { adminSystemRuntimeRestart?: IAuthResult } };
      return response.data?.adminSystemRuntimeRestart ?? failed;
    } catch {
      return failed;
    }
  },
  storage: (refresh = false) =>
    query<IStatsResult & { storage?: ISystemStorage }>(StorageQuery, 'adminSystemStorage', {
      refresh,
    }),
  runtimeDeploy: async (): Promise<IStatsResult & { started?: boolean }> => {
    try {
      const response = (await client().mutate({
        mutation: RuntimeDeployMutation as never,
      })) as { data?: { adminSystemRuntimeDeploy?: IStatsResult & { started?: boolean } } };
      return response.data?.adminSystemRuntimeDeploy ?? { success: false, error: 'unknown' };
    } catch {
      return { success: false, error: 'unknown' };
    }
  },
  /** New output of a build since `offset` (same file `id`). */
  buildLog: (app: 'frontend' | 'admin', offset: number, id: string | null) =>
    query<
      IStatsResult & {
        text?: string;
        offset?: number;
        id?: string;
        reset?: boolean;
        running?: boolean;
      }
    >(BuildLogQuery, 'adminSystemBuildLog', { app, offset, id }),
  /** Starts the build (`shell/build.sh`) of the frontend or the admin app on the live server. */
  buildDeploy: async (app: 'frontend' | 'admin'): Promise<IStatsResult & { started?: boolean }> => {
    try {
      const response = (await client().mutate({
        mutation: BuildDeployMutation as never,
        variables: { app },
      })) as { data?: { adminSystemBuildDeploy?: IStatsResult & { started?: boolean } } };
      return response.data?.adminSystemBuildDeploy ?? { success: false, error: 'unknown' };
    } catch {
      return { success: false, error: 'unknown' };
    }
  },
  releasePlan: async (plan: {
    bump: SystemReleaseBump;
    notes: string;
    required: boolean;
    app: SystemDeployApp;
    buildPath: string;
  }): Promise<IStatsResult & { release?: ISystemRelease }> => {
    try {
      const response = (await client().mutate({
        mutation: ReleasePlanMutation as never,
        variables: plan,
      })) as { data?: { adminSystemReleasePlan?: IStatsResult & { release?: ISystemRelease } } };
      return response.data?.adminSystemReleasePlan ?? { success: false, error: 'unknown' };
    } catch {
      return { success: false, error: 'unknown' };
    }
  },
};
