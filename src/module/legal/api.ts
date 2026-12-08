import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { ILegalPageItem, ILegalResult } from './types';

const ListQuery = parse(`
  query AdminLegalPageList {
    adminLegalPageList { success error pages }
  }
`);
const SaveMutation = parse(`
  mutation AdminLegalPageSave(
    $slug: String!, $name: String, $title: String!, $content: String, $isNew: Boolean
  ) {
    adminLegalPageSave(
      slug: $slug, name: $name, title: $title, content: $content, isNew: $isNew
    ) { success error field page }
  }
`);
const SetActiveMutation = parse(`
  mutation AdminLegalPageSetActive($slug: String!, $active: Boolean!) {
    adminLegalPageSetActive(slug: $slug, active: $active) { success error field page }
  }
`);
const RemoveMutation = parse(`
  mutation AdminLegalPageRemove($slug: String!) {
    adminLegalPageRemove(slug: $slug) { success error field }
  }
`);

interface IRaw {
  success?: boolean;
  error?: string | null;
  field?: string | null;
  [key: string]: unknown;
}

const client = () => getMeshClient().graphql();

/** Runtime error code (`legal_page_title`) → short key (`title`) for `legal:errors.*`. */
const errorKey = (code?: string | null) => {
  if (!code) return 'unknown';
  if (code === 'not_authorized') return 'unknown';
  const prefix = 'legal_page_';
  return code.startsWith(prefix) ? code.slice(prefix.length) : 'unknown';
};

const run = async <T>(
  operation: 'query' | 'mutate',
  doc: unknown,
  field: string,
  pick: (raw: IRaw) => T,
  variables?: Record<string, unknown>
): Promise<ILegalResult<T>> => {
  try {
    const response = (
      operation === 'query'
        ? await client().query({ query: doc as never, variables, fetchPolicy: 'no-cache' })
        : await client().mutate({ mutation: doc as never, variables })
    ) as { data?: Record<string, IRaw | null> };
    const raw = response.data?.[field];
    if (!raw?.success) return { ok: false, error: errorKey(raw?.error) };
    return { ok: true, data: pick(raw) };
  } catch (error) {
    console.warn('[admin-legal]', (error as Error)?.message);
    return { ok: false, error: 'network' };
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/legal`). */
export const LegalPageAdminApi = {
  list: () =>
    run<ILegalPageItem[]>(
      'query',
      ListQuery,
      'adminLegalPageList',
      raw => (raw.pages as ILegalPageItem[]) ?? []
    ),
  /** Creates (`isNew`, with a name) or updates a page. */
  save: (slug: string, values: { name?: string; title: string; content: string }, isNew: boolean) =>
    run<ILegalPageItem>('mutate', SaveMutation, 'adminLegalPageSave', raw => raw.page as ILegalPageItem, {
      slug,
      isNew,
      ...values,
    }),
  /** Switches a page on or off (also protected pages). */
  setActive: (slug: string, active: boolean) =>
    run<ILegalPageItem>(
      'mutate',
      SetActiveMutation,
      'adminLegalPageSetActive',
      raw => raw.page as ILegalPageItem,
      { slug, active }
    ),
  remove: (slug: string) =>
    run<true>('mutate', RemoveMutation, 'adminLegalPageRemove', () => true, { slug }),
};
