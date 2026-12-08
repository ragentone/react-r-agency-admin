import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { IMailTemplateDetail, IMailTemplateItem } from './types';

const RESULT = 'success error field';
const doc = {
  list: parse(`query AdminMailTemplateList { adminMailTemplateList { ${RESULT} mails } }`),
  get: parse(`
    query AdminMailTemplateGet($key: String!) {
      adminMailTemplateGet(key: $key) { ${RESULT} mail }
    }`),
  save: parse(`
    mutation AdminMailTemplateSave($key: String!, $source: String!) {
      adminMailTemplateSave(key: $key, source: $source) { ${RESULT} }
    }`),
  subject: parse(`
    mutation AdminMailTemplateSubject($key: String!, $subject: String!) {
      adminMailTemplateSubject(key: $key, subject: $subject) { ${RESULT} }
    }`),
  reset: parse(`
    mutation AdminMailTemplateReset($key: String!) {
      adminMailTemplateReset(key: $key) { ${RESULT} }
    }`),
  preview: parse(`
    query AdminMailTemplatePreview($key: String!, $locale: String, $source: String!) {
      adminMailTemplatePreview(key: $key, locale: $locale, source: $source) { ${RESULT} preview }
    }`),
  test: parse(`
    mutation AdminMailTemplateTest($key: String!, $locale: String, $source: String!, $email: String!) {
      adminMailTemplateTest(key: $key, locale: $locale, source: $source, email: $email) { ${RESULT} }
    }`),
};

export interface IMailTemplateResult {
  success: boolean;
  error?: string | null;
  /** On `template_error`: the compile message. */
  field?: string | null;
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

/** System mail templates (`adminMailTemplate<Name>`). */
export const MailTemplateApi = {
  list: () =>
    run<IMailTemplateResult & { mails?: IMailTemplateItem[] }>(
      () => client().query({ query: doc.list as never, fetchPolicy: 'no-cache' }),
      'adminMailTemplateList'
    ),
  get: (key: string) =>
    run<IMailTemplateResult & { mail?: IMailTemplateDetail | null }>(
      () => client().query({ query: doc.get as never, variables: { key }, fetchPolicy: 'no-cache' }),
      'adminMailTemplateGet'
    ),
  save: (key: string, source: string) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.save as never, variables: { key, source } }),
      'adminMailTemplateSave'
    ),
  subject: (key: string, subject: string) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.subject as never, variables: { key, subject } }),
      'adminMailTemplateSubject'
    ),
  reset: (key: string) =>
    run<IMailTemplateResult>(
      () => client().mutate({ mutation: doc.reset as never, variables: { key } }),
      'adminMailTemplateReset'
    ),
  preview: (key: string, source: string, locale: string) =>
    run<IMailTemplateResult & { preview?: { html: string } | null }>(
      () =>
        client().query({
          query: doc.preview as never,
          variables: { key, source, locale },
          fetchPolicy: 'no-cache',
        }),
      'adminMailTemplatePreview'
    ),
  test: (key: string, source: string, email: string) =>
    run<IMailTemplateResult>(
      () =>
        client().mutate({ mutation: doc.test as never, variables: { key, source, email } }),
      'adminMailTemplateTest'
    ),
};
