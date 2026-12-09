import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { IJsxResult, IMailTemplateDetail, IMailTemplateItem } from './types';

const RESULT = 'success error field';
const ERRORS = `${RESULT} errors`;
const doc = {
  list: parse(`query AdminMailTemplateList { adminMailTemplateList { ${RESULT} mails } }`),
  get: parse(`
    query AdminMailTemplateGet($key: String!) {
      adminMailTemplateGet(key: $key) { ${RESULT} mail }
    }`),
  checkJsx: parse(`
    query AdminMailTemplateCheckJsx($key: String!, $jsx: String!) {
      adminMailTemplateCheckJsx(key: $key, jsx: $jsx) { ${ERRORS} }
    }`),
  saveJsx: parse(`
    mutation AdminMailTemplateSaveJsx($key: String!, $jsx: String!) {
      adminMailTemplateSaveJsx(key: $key, jsx: $jsx) { ${ERRORS} }
    }`),
  subject: parse(`
    mutation AdminMailTemplateSubject($key: String!, $subject: String!) {
      adminMailTemplateSubject(key: $key, subject: $subject) { ${RESULT} }
    }`),
  reset: parse(`
    mutation AdminMailTemplateReset($key: String!) {
      adminMailTemplateReset(key: $key) { ${RESULT} }
    }`),
  previewJsx: parse(`
    query AdminMailTemplatePreviewJsx($key: String!, $locale: String, $jsx: String!) {
      adminMailTemplatePreviewJsx(key: $key, locale: $locale, jsx: $jsx) { ${ERRORS} preview }
    }`),
  documentTypes: parse(`query AdminDocumentTemplateList { adminDocumentTemplateList { success error templates } }`),
  testJsx: parse(`
    mutation AdminMailTemplateTestJsx(
      $key: String!
      $locale: String
      $jsx: String!
      $email: String!
      $attachments: JSON
      $documents: JSON
    ) {
      adminMailTemplateTestJsx(
        key: $key
        locale: $locale
        jsx: $jsx
        email: $email
        attachments: $attachments
        documents: $documents
      ) { ${ERRORS} }
    }`),
};

/** A document type that can be attached to the test mail (rendered with its example data). */
export interface IMailDocumentType {
  key: string;
  label: string;
}

/** A file of the test mail as the runtime expects it. */
export interface IMailTestAttachment {
  filename: string;
  contentType: string;
  contentBase64: string;
}

const client = () => getMeshClient().graphql();

/** Runs one operation and returns the named field, or a generic failure. */
export const run = async <T extends IJsxResult>(call: () => Promise<unknown>, field: string): Promise<T> => {
  try {
    const response = (await call()) as { data?: Record<string, T | null> };
    return response.data?.[field] ?? ({ success: false, error: 'unknown' } as T);
  } catch (error) {
    console.warn('[admin-mailer]', (error as Error)?.message);
    return { success: false, error: 'unknown' } as T;
  }
};

/** System mail templates (`adminMailTemplate<Name>`). Bodies are JSX; problems come back as `errors`. */
export const MailTemplateApi = {
  list: () =>
    run<IJsxResult & { mails?: IMailTemplateItem[] }>(
      () => client().query({ query: doc.list as never, fetchPolicy: 'no-cache' }),
      'adminMailTemplateList'
    ),
  get: (key: string) =>
    run<IJsxResult & { mail?: IMailTemplateDetail | null }>(
      () => client().query({ query: doc.get as never, variables: { key }, fetchPolicy: 'no-cache' }),
      'adminMailTemplateGet'
    ),
  checkJsx: (key: string, jsx: string) =>
    run<IJsxResult>(
      () =>
        client().query({ query: doc.checkJsx as never, variables: { key, jsx }, fetchPolicy: 'no-cache' }),
      'adminMailTemplateCheckJsx'
    ),
  saveJsx: (key: string, jsx: string) =>
    run<IJsxResult>(
      () => client().mutate({ mutation: doc.saveJsx as never, variables: { key, jsx } }),
      'adminMailTemplateSaveJsx'
    ),
  subject: (key: string, subject: string) =>
    run<IJsxResult>(
      () => client().mutate({ mutation: doc.subject as never, variables: { key, subject } }),
      'adminMailTemplateSubject'
    ),
  reset: (key: string) =>
    run<IJsxResult>(
      () => client().mutate({ mutation: doc.reset as never, variables: { key } }),
      'adminMailTemplateReset'
    ),
  previewJsx: (key: string, jsx: string, locale: string) =>
    run<IJsxResult & { preview?: { html: string } | null }>(
      () =>
        client().query({
          query: doc.previewJsx as never,
          variables: { key, jsx, locale },
          fetchPolicy: 'no-cache',
        }),
      'adminMailTemplatePreviewJsx'
    ),
  testJsx: (
    key: string,
    jsx: string,
    email: string,
    attachments: IMailTestAttachment[] = [],
    documents: string[] = []
  ) =>
    run<IJsxResult>(
      () =>
        client().mutate({
          mutation: doc.testJsx as never,
          variables: {
            key,
            jsx,
            email,
            attachments: attachments.length ? attachments : null,
            documents: documents.length ? documents : null,
          },
        }),
      'adminMailTemplateTestJsx'
    ),
  /** Document types of the document module (key and label), attachable to the test mail. */
  documentTypes: () =>
    run<IJsxResult & { templates?: IMailDocumentType[] | null }>(
      () => client().query({ query: doc.documentTypes as never, fetchPolicy: 'no-cache' }),
      'adminDocumentTemplateList'
    ),
};
