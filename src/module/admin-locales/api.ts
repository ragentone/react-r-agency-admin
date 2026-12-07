import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { ILocaleItem, LocaleResult } from './types';

const ListQuery = parse(`
  query AdminLocaleList {
    adminLocaleList { success error locales }
  }
`);
const SetActiveMutation = parse(`
  mutation AdminLocaleSetActive($code: String!, $active: Boolean!) {
    adminLocaleSetActive(code: $code, active: $active) { success error field locale }
  }
`);
const CreateMutation = parse(`
  mutation AdminLocaleCreate($code: String!, $name: String!, $timezone: String!) {
    adminLocaleCreate(code: $code, name: $name, timezone: $timezone) { success error field locale }
  }
`);
const RemoveMutation = parse(`
  mutation AdminLocaleRemove($code: String!) {
    adminLocaleRemove(code: $code) { success error field }
  }
`);
const SetTimezoneMutation = parse(`
  mutation AdminLocaleSetTimezone($code: String!, $timezone: String!) {
    adminLocaleSetTimezone(code: $code, timezone: $timezone) { success error field locale }
  }
`);

interface IRaw {
  success?: boolean;
  error?: string | null;
  field?: string | null;
  [key: string]: unknown;
}

const client = () => getMeshClient().graphql();

/** Runtime error code → translation key (`admin-locales:error.*`). */
const errorKey = (code?: string | null) => {
  if (!code) return 'error.unknown';
  if (code === 'not_authorized') return 'error.notAuthorized';
  const map: Record<string, string> = {
    locale_base_inactive: 'error.baseInactive',
    locale_not_found: 'error.notFound',
    locale_timezone: 'error.timezone',
    locale_code_invalid: 'error.codeInvalid',
    locale_exists: 'error.exists',
    locale_name_invalid: 'error.nameInvalid',
    locale_base_delete: 'error.baseDelete',
    locale_default_delete: 'error.defaultDelete',
  };
  return map[code] ?? 'error.unknown';
};

const run = async <T>(
  operation: 'query' | 'mutate',
  doc: unknown,
  field: string,
  pick: (raw: IRaw) => T,
  variables?: Record<string, unknown>
): Promise<LocaleResult<T>> => {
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
    console.warn('[admin-locales]', (error as Error)?.message);
    return { ok: false, error: 'error.network' };
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/i18n`). */
export const LocaleAdminApi = {
  list: () =>
    run<ILocaleItem[]>(
      'query',
      ListQuery,
      'adminLocaleList',
      raw => (raw.locales as ILocaleItem[]) ?? []
    ),
  setActive: (code: string, active: boolean) =>
    run<ILocaleItem>(
      'mutate',
      SetActiveMutation,
      'adminLocaleSetActive',
      raw => raw.locale as ILocaleItem,
      { code, active }
    ),
  create: (code: string, name: string, timezone: string) =>
    run<ILocaleItem>(
      'mutate',
      CreateMutation,
      'adminLocaleCreate',
      raw => raw.locale as ILocaleItem,
      { code, name, timezone }
    ),
  remove: (code: string) =>
    run<null>('mutate', RemoveMutation, 'adminLocaleRemove', () => null, { code }),
  setTimezone: (code: string, timezone: string) =>
    run<ILocaleItem>(
      'mutate',
      SetTimezoneMutation,
      'adminLocaleSetTimezone',
      raw => raw.locale as ILocaleItem,
      { code, timezone }
    ),
};
