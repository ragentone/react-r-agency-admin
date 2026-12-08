import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { IMailPlaceholder, IMailTemplateDraft, IMailTemplateItem } from './types';

const RESULT = 'success error field';
const doc = {
  list: parse(`query AdminMailTemplateList { adminMailTemplateList { success error mails } }`),
  get: parse(`
    query AdminMailTemplateGet($key: String!, $locale: String) {
      adminMailTemplateGet(key: $key, locale: $locale) { ${RESULT} mail }
    }`),
  save: parse(`
    mutation AdminMailTemplateSave($key: String!, $locale: String, $values: JSON!) {
      adminMailTemplateSave(key: $key, locale: $locale, values: $values) { ${RESULT} }
    }`),
  preview: parse(`
    query AdminMailTemplatePreview($key: String!, $values: JSON!) {
      adminMailTemplatePreview(key: $key, values: $values) { ${RESULT} preview }
    }`),
  test: parse(`
    mutation AdminMailTemplateTest($key: String!, $values: JSON!, $email: String!) {
      adminMailTemplateTest(key: $key, values: $values, email: $email) { ${RESULT} }
    }`),
  reset: parse(`
    mutation AdminMailTemplateReset($key: String!, $locale: String) {
      adminMailTemplateReset(key: $key, locale: $locale) { ${RESULT} }
    }`),
};

export interface IMailTemplateResult {
  success: boolean;
  error?: string | null;
}

export interface IMailTemplateDetail extends IMailTemplateDraft {
  key: string;
  group: string;
  from: 'system' | 'apps';
  locale: string;
  stored: boolean;
  customized: boolean;
  /** Placeholders the mail must contain (`{name}`). */
  required: string[];
  /** Placeholders of the mail file, offered in the editor. */
  placeholders: IMailPlaceholder[];
}

const client = () => getMeshClient().graphql();

/** Runs one operation and returns the named field, or a generic failure. */
const run = async <T extends IMailTemplateResult>(
  call: () => Promise<unknown>,
  field: string
): Promise<T> => {
  try {
    const response = (await call()) as { data?: Record<string, T | null> };
    return response.data?.[field] ?? ({ success: false, error: 'unknown' } as T);
  } catch (error) {
    console.warn('[admin-mailer]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

/** System mail texts (`adminMailTemplate<Name>`). */
export const MailTemplateApi = {
  list: () =>
    run<IMailTemplateResult & { mails?: IMailTemplateItem[] }>(
      () => client().query({ query: doc.list as never, fetchPolicy: 'no-cache' }),
      'adminMailTemplateList'
    ),
  get: (key: string, locale: string) =>
    run<IMailTemplateResult & { mail?: IMailTemplateDetail | null }>(
      () =>
        client().query({
          query: doc.get as never,
          variables: { key, locale },
          fetchPolicy: 'no-cache',
        }),
      'adminMailTemplateGet'
    ),
  save: (key: string, locale: string, values: IMailTemplateDraft) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.save as never, variables: { key, locale, values } }),
      'adminMailTemplateSave'
    ),
  preview: (key: string, values: IMailTemplateDraft) =>
    run<IMailTemplateResult & { preview?: { subject: string; html: string } | null }>(
      () =>
        client().query({
          query: doc.preview as never,
          variables: { key, values },
          fetchPolicy: 'no-cache',
        }),
      'adminMailTemplatePreview'
    ),
  test: (key: string, values: IMailTemplateDraft, email: string) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.test as never, variables: { key, values, email } }),
      'adminMailTemplateTest'
    ),
  reset: (key: string, locale: string) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.reset as never, variables: { key, locale } }),
      'adminMailTemplateReset'
    ),
};
