import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type {
  IFlowAdmin,
  IFlowDetail,
  IFlowLog,
  IFlowResult,
  IFlowRow,
  IFlowStep,
  IFlowTrigger,
} from './types';

/* Parsed here, like admin-cron: works before codegen knows the new operations. */
const doc = {
  list: parse(
    `query AdminFlowList($page: Int, $pageSize: Int) { adminFlowList(page: $page, pageSize: $pageSize) { success error flows total } }`
  ),
  get: parse(`query AdminFlowGet($id: ID!) { adminFlowGet(id: $id) { success error flow } }`),
  logs: parse(`query AdminFlowLogs($id: ID!) { adminFlowLogs(id: $id) { success error logs } }`),
  save: parse(
    `mutation AdminFlowSave($id: ID, $values: JSON!) { adminFlowSave(id: $id, values: $values) { success error field id } }`
  ),
  admins: parse(
    `query AdminFlowAdmins($search: String, $page: Int, $pageSize: Int, $ids: String) { adminFlowAdmins(search: $search, page: $page, pageSize: $pageSize, ids: $ids) { success error admins total } }`
  ),
  triggers: parse(`query AdminFlowTriggers { adminFlowTriggers { success error triggers } }`),
  remove: parse(
    `mutation AdminFlowDelete($id: ID!) { adminFlowDelete(id: $id) { success error field } }`
  ),
};

const client = () => getMeshClient().graphql();

const run = async <T extends IFlowResult>(call: () => Promise<unknown>, field: string) => {
  try {
    const response = (await call()) as {
      data?: Record<string, T | null>;
      errors?: { message: string }[];
    };
    const result = response.data?.[field];
    if (result) return result;
    const message = response.errors?.map(e => e.message).join(' | ') || `no data for ${field}`;
    console.error('[flow]', field, message);
    return { success: false, error: 'unknown', message } as T;
  } catch (error) {
    const message = (error as Error)?.message ?? String(error);
    console.error('[flow]', field, message);
    return { success: false, error: 'unknown', message } as T;
  }
};

/** Admin only (`admin:user`, checked in the runtime). */
export const FlowApi = {
  list: (page = 1, pageSize = 20) =>
    run<IFlowResult & { flows?: IFlowRow[]; total?: number }>(
      () =>
        client().query({
          query: doc.list as never,
          variables: { page, pageSize },
          fetchPolicy: 'no-cache',
        }),
      'adminFlowList'
    ),
  get: (id: string) =>
    run<IFlowResult & { flow?: IFlowDetail }>(
      () => client().query({ query: doc.get as never, variables: { id }, fetchPolicy: 'no-cache' }),
      'adminFlowGet'
    ),
  logs: (id: string) =>
    run<IFlowResult & { logs?: IFlowLog[] }>(
      () =>
        client().query({ query: doc.logs as never, variables: { id }, fetchPolicy: 'no-cache' }),
      'adminFlowLogs'
    ),
  admins: (args: { search?: string; page?: number; pageSize?: number; ids?: string[] }) =>
    run<IFlowResult & { admins?: IFlowAdmin[]; total?: number }>(
      () =>
        client().query({
          query: doc.admins as never,
          variables: {
            search: args.search ?? '',
            page: args.page ?? 1,
            pageSize: args.pageSize ?? 25,
            ids: args.ids?.join(',') ?? null,
          },
          fetchPolicy: 'no-cache',
        }),
      'adminFlowAdmins'
    ),
  triggers: () =>
    run<IFlowResult & { triggers?: IFlowTrigger[] }>(
      () => client().query({ query: doc.triggers as never, fetchPolicy: 'no-cache' }),
      'adminFlowTriggers'
    ),
  save: (
    id: string | null,
    values: { name: string; event: string; active: boolean; steps: IFlowStep[] }
  ) =>
    run<IFlowResult & { id?: string }>(
      () => client().mutate({ mutation: doc.save as never, variables: { id, values } }),
      'adminFlowSave'
    ),
  remove: (id: string) =>
    run<IFlowResult>(
      () => client().mutate({ mutation: doc.remove as never, variables: { id } }),
      'adminFlowDelete'
    ),
};
