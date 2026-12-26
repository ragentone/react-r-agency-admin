import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { ITurnStatus } from './types';

/* Parsed here instead of codegen `graphql()` (works before Vite saw the new operation). */
const doc = {
  status: parse(`query AdminTurnStatus { adminTurnStatus { success error status } }`),
  ice: parse(`query AdminTurnIce { adminTurnIce { success error iceServers } }`),
};

interface ITurnResult {
  success: boolean;
  error?: string | null;
}

/** Runs a query and returns the named result field; errors become `success: false`. */
const read = async <T extends ITurnResult>(query: unknown, field: string): Promise<T> => {
  try {
    const response = (await getMeshClient()
      .graphql()
      .query({ query: query as never, fetchPolicy: 'no-cache' })) as {
      data?: Record<string, T | null>;
    };
    return response.data?.[field] ?? ({ success: false, error: 'unknown' } as T);
  } catch (error) {
    console.warn('[admin-turn]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/peer/turn`). */
export const AdminTurnApi = {
  status: () => read<ITurnResult & { status?: ITurnStatus }>(doc.status, 'adminTurnStatus'),
  /** Contains the TURN password: only for the connection test, never shown. */
  ice: () => read<ITurnResult & { iceServers?: RTCIceServer[] }>(doc.ice, 'adminTurnIce'),
};
