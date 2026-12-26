import type { DocumentNode } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

const isQuery = (doc: DocumentNode) =>
  doc.definitions.some(d => d.kind === 'OperationDefinition' && d.operation === 'query');

export interface IRaw {
  success?: boolean;
  error?: string | null;
  field?: string | null;
  [key: string]: unknown;
}

export interface IRunResult<T> {
  ok: boolean;
  data?: T;
  /** `error.*` key. */
  error?: string;
  field?: string | null;
}

/** Runtime error code → error key. */
const errorKey = (code?: string | null) => {
  if (code === 'not_authorized') return 'error.not_authorized';
  return 'error.unknown';
};

export const run = async <T>(
  doc: DocumentNode,
  field: string,
  pick: (raw: IRaw) => T,
  variables?: Record<string, unknown>
): Promise<IRunResult<T>> => {
  try {
    const client = getMeshClient().graphql();
    const response = (
      isQuery(doc)
        ? await client.query({ query: doc as never, variables, fetchPolicy: 'no-cache' })
        : await client.mutate({ mutation: doc as never, variables })
    ) as { data?: Record<string, IRaw | null> };
    const raw = response.data?.[field];
    if (!raw?.success) return { ok: false, error: errorKey(raw?.error), field: raw?.field };
    return { ok: true, data: pick(raw) };
  } catch (error) {
    console.warn('[admin-documents]', (error as Error)?.message);
    return { ok: false, error: 'error.network' };
  }
};
