import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type {
  ITextBlockImportReport,
  ITextBlockItem,
  ITextBlockMeta,
  ITextBlockResult,
  TextBlockLocale,
} from './types';

const ListQuery = parse(`
  query AdminTextBlockList {
    adminTextBlockList { success error blocks }
  }
`);
const SaveMutation = parse(`
  mutation AdminTextBlockSave(
    $key: String!, $locale: String!, $title: String!,
    $type: String!, $visibility: String!, $value: String
  ) {
    adminTextBlockSave(
      key: $key, locale: $locale, title: $title,
      type: $type, visibility: $visibility, value: $value
    ) { success error field block }
  }
`);
const RemoveMutation = parse(`
  mutation AdminTextBlockRemove($key: String!) {
    adminTextBlockRemove(key: $key) { success error field removed }
  }
`);

const ImportMutation = parse(`
  mutation AdminTextBlockImport($json: String!, $apply: Boolean) {
    adminTextBlockImportJson(json: $json, apply: $apply) { success error field report }
  }
`);

const CacheGetQuery = parse(`
  query AdminTextBlockCacheGet {
    adminTextBlockCacheGet { success enabled }
  }
`);
const CacheWarmMutation = parse(`
  mutation AdminTextBlockCacheWarm {
    adminTextBlockCacheWarm { success error count }
  }
`);
const CacheSetMutation = parse(`
  mutation AdminTextBlockCacheSet($enabled: Boolean!) {
    adminTextBlockCacheSet(enabled: $enabled) { success error enabled }
  }
`);

interface IRaw {
  success?: boolean;
  error?: string | null;
  field?: string | null;
  [key: string]: unknown;
}

const client = () => getMeshClient().graphql();

/** Runtime error code → translation key (`text-blocks:error.*`). */
const errorKey = (code?: string | null) => {
  if (!code) return 'error.unknown';
  if (code === 'not_authorized') return 'error.notAuthorized';
  const prefix = 'text_block_';
  return code.startsWith(prefix) ? `error.${code.slice(prefix.length)}` : 'error.unknown';
};

const run = async <T>(
  operation: 'query' | 'mutate',
  doc: unknown,
  field: string,
  pick: (raw: IRaw) => T,
  variables?: Record<string, unknown>
): Promise<ITextBlockResult<T>> => {
  try {
    const response = (
      operation === 'query'
        ? await client().query({ query: doc as never, variables, fetchPolicy: 'no-cache' })
        : await client().mutate({ mutation: doc as never, variables })
    ) as { data?: Record<string, IRaw | null> };
    const raw = response.data?.[field];
    if (!raw?.success) return { ok: false, error: errorKey(raw?.error), field: raw?.field };
    return { ok: true, data: pick(raw) };
  } catch (error) {
    console.warn('[admin-text-blocks]', (error as Error)?.message);
    return { ok: false, error: 'error.network' };
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/text-block`). */
export const TextBlockAdminApi = {
  list: () =>
    run<ITextBlockItem[]>(
      'query',
      ListQuery,
      'adminTextBlockList',
      raw => (raw.blocks as ITextBlockItem[]) ?? []
    ),
  save: (key: string, meta: ITextBlockMeta, locale: TextBlockLocale, value: string) =>
    run<ITextBlockItem>(
      'mutate',
      SaveMutation,
      'adminTextBlockSave',
      raw => raw.block as ITextBlockItem,
      {
        key,
        locale,
        ...meta,
        value,
      }
    ),
  remove: (key: string) =>
    run<true>('mutate', RemoveMutation, 'adminTextBlockRemove', () => true, { key }),
  /** Nested JSON file → preview (`apply` false) or import of the new and changed texts. */
  importJson: (json: string, apply: boolean) =>
    run<ITextBlockImportReport>(
      'mutate',
      ImportMutation,
      'adminTextBlockImportJson',
      raw => raw.report as ITextBlockImportReport,
      { json, apply }
    ),
  cache: {
    get: () =>
      run<boolean>('query', CacheGetQuery, 'adminTextBlockCacheGet', raw => Boolean(raw.enabled)),
    warm: () =>
      run<number>('mutate', CacheWarmMutation, 'adminTextBlockCacheWarm', raw => Number(raw.count) || 0),
    set: (enabled: boolean) =>
      run<boolean>('mutate', CacheSetMutation, 'adminTextBlockCacheSet', raw => Boolean(raw.enabled), {
        enabled,
      }),
  },
};
