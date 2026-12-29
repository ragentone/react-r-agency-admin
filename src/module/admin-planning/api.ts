import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type {
  IPlanListResult,
  IPlanResult,
  IResult,
  ITicketListResult,
  ITicketResult,
  Values,
} from './types';

const DETAIL = 'success error ticket entries image';

/* Parsed here instead of codegen `graphql()` (works before Vite saw the new operation). */
const doc = {
  tickets: parse(
    `query AdminDevTicketList { adminDevTicketList { success error tickets admins } }`
  ),
  ticket: parse(`query AdminDevTicketGet($id: ID!) { adminDevTicketGet(id: $id) { ${DETAIL} } }`),
  create: parse(`mutation AdminDevTicketCreate($values: JSON!) {
    adminDevTicketCreate(values: $values) { ${DETAIL} }
  }`),
  update: parse(`mutation AdminDevTicketUpdate($id: ID!, $values: JSON!) {
    adminDevTicketUpdate(id: $id, values: $values) { ${DETAIL} }
  }`),
  comment: parse(`mutation AdminDevTicketComment($id: ID!, $text: String!, $internal: Boolean!) {
    adminDevTicketComment(id: $id, text: $text, internal: $internal) { ${DETAIL} }
  }`),
  remove: parse(`mutation AdminDevTicketDelete($id: ID!) {
    adminDevTicketDelete(id: $id) { success error }
  }`),
  merge: parse(`mutation AdminDevTicketMerge($id: ID!, $targetId: ID!) {
    adminDevTicketMerge(id: $id, targetId: $targetId) { success error }
  }`),
  unmerge: parse(`mutation AdminDevTicketUnmerge($id: ID!) {
    adminDevTicketUnmerge(id: $id) { success error }
  }`),
  toPlan: parse(`mutation AdminDevTicketToPlan($id: ID!) {
    adminDevTicketToPlan(id: $id) { ${DETAIL} }
  }`),
  plan: parse(`query AdminDevPlanList { adminDevPlanList { success error items } }`),
  planSave: parse(`mutation AdminDevPlanSave($id: ID, $values: JSON!) {
    adminDevPlanSave(id: $id, values: $values) { success error item }
  }`),
  planRemove: parse(`mutation AdminDevPlanDelete($id: ID!) {
    adminDevPlanDelete(id: $id) { success error }
  }`),
};

/** Runs an operation and returns the named result field; errors become `success: false`. */
const run = async <T extends IResult>(
  kind: 'query' | 'mutation',
  document: unknown,
  field: string,
  variables: Values = {}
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
    console.warn('[admin-planning]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/dev-plan`). */
export const PlanningApi = {
  tickets: () => run<ITicketListResult>('query', doc.tickets, 'adminDevTicketList'),
  ticket: (id: string) => run<ITicketResult>('query', doc.ticket, 'adminDevTicketGet', { id }),
  createTicket: (values: Values) =>
    run<ITicketResult>('mutation', doc.create, 'adminDevTicketCreate', { values }),
  updateTicket: (id: string, values: Values) =>
    run<ITicketResult>('mutation', doc.update, 'adminDevTicketUpdate', { id, values }),
  comment: (id: string, text: string, internal: boolean) =>
    run<ITicketResult>('mutation', doc.comment, 'adminDevTicketComment', { id, text, internal }),
  removeTicket: (id: string) =>
    run<IResult>('mutation', doc.remove, 'adminDevTicketDelete', { id }),
  merge: (id: string, targetId: string) =>
    run<IResult>('mutation', doc.merge, 'adminDevTicketMerge', { id, targetId }),
  unmerge: (id: string) => run<IResult>('mutation', doc.unmerge, 'adminDevTicketUnmerge', { id }),
  toPlan: (id: string) =>
    run<ITicketResult>('mutation', doc.toPlan, 'adminDevTicketToPlan', { id }),
  plan: () => run<IPlanListResult>('query', doc.plan, 'adminDevPlanList'),
  savePlan: (id: string | null, values: Values) =>
    run<IPlanResult>('mutation', doc.planSave, 'adminDevPlanSave', { id, values }),
  removePlan: (id: string) =>
    run<IResult>('mutation', doc.planRemove, 'adminDevPlanDelete', { id }),
};
