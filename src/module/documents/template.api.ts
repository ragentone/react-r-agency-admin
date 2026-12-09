import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import { run } from '../shop/api.run';

export interface IDocumentTemplateItem {
  key: string;
  label: string;
  customized: boolean;
  placeholders: string[];
  required: string[];
}

/** A switch of a document type, e.g. "Lieferdatum anzeigen"; templates read it as `settings.<key>`. */
export interface IDocumentSetting {
  key: string;
  label: string;
  description?: string;
  type: 'boolean';
  default: boolean;
  value: boolean;
}

/** Values of the switches by key. */
export type DocumentSettings = Record<string, boolean>;

export interface IDocumentTemplateDetail extends IDocumentTemplateItem {
  jsx: string;
  defaultJsx: string;
  settings: IDocumentSetting[];
  /** Languages of the runtime (APP_LOCALES), e.g. `de`, `en`, `ru`. */
  locales: string[];
}

export interface IJsxProblem {
  message: string;
  line: number;
  column: number;
}

const RESULT = 'success error';

const doc = {
  list: parse(`query AdminDocumentTemplateList { adminDocumentTemplateList { ${RESULT} templates } }`),
  get: parse(`
    query AdminDocumentTemplateGet($key: String!) {
      adminDocumentTemplateGet(key: $key) { ${RESULT} template }
    }`),
  check: parse(`
    query AdminDocumentTemplateCheckJsx($key: String!, $jsx: String!) {
      adminDocumentTemplateCheckJsx(key: $key, jsx: $jsx) { ${RESULT} errors }
    }`),
  save: parse(`
    mutation AdminDocumentTemplateSaveJsx($key: String!, $jsx: String!) {
      adminDocumentTemplateSaveJsx(key: $key, jsx: $jsx) { ${RESULT} errors }
    }`),
  saveSettings: parse(`
    mutation AdminDocumentTemplateSaveSettings($key: String!, $settings: JSON!) {
      adminDocumentTemplateSaveSettings(key: $key, settings: $settings) { ${RESULT} }
    }`),
  reset: parse(`
    mutation AdminDocumentTemplateReset($key: String!) {
      adminDocumentTemplateReset(key: $key) { ${RESULT} }
    }`),
  preview: parse(`
    query AdminDocumentTemplatePreview($key: String!, $jsx: String!, $settings: JSON, $locale: String) {
      adminDocumentTemplatePreview(key: $key, jsx: $jsx, settings: $settings, locale: $locale) { ${RESULT} pdfBase64 errors }
    }`),
};

/** Check and save return their JSX problems even when `success` is false, so they bypass `run`. */
const problems = async (
  query: unknown,
  field: string,
  variables: Record<string, string>,
  mutate = false
): Promise<{ ok: boolean; errors: IJsxProblem[]; error?: string }> => {
  try {
    const client = getMeshClient().graphql();
    const response = (
      mutate
        ? await client.mutate({ mutation: query as never, variables })
        : await client.query({ query: query as never, variables, fetchPolicy: 'no-cache' })
    ) as { data?: Record<string, { success?: boolean; errors?: IJsxProblem[]; error?: string } | null> };
    const raw = response.data?.[field];
    if (!raw) return { ok: false, errors: [], error: 'error.network' };
    return { ok: true, errors: raw.errors ?? [], error: raw.error ?? undefined };
  } catch (error) {
    console.warn('[admin-documents]', (error as Error)?.message);
    return { ok: false, errors: [], error: 'error.network' };
  }
};

export const DocumentTemplateApi = {
  list: () =>
    run(doc.list, 'adminDocumentTemplateList', raw => (raw.templates as IDocumentTemplateItem[]) ?? []),
  get: (key: string) =>
    run(doc.get, 'adminDocumentTemplateGet', raw => raw.template as IDocumentTemplateDetail, { key }),
  check: (key: string, jsx: string) => problems(doc.check, 'adminDocumentTemplateCheckJsx', { key, jsx }),
  save: (key: string, jsx: string) => problems(doc.save, 'adminDocumentTemplateSaveJsx', { key, jsx }, true),
  saveSettings: (key: string, settings: DocumentSettings) =>
    run(doc.saveSettings, 'adminDocumentTemplateSaveSettings', () => true, { key, settings }),
  reset: (key: string) => run(doc.reset, 'adminDocumentTemplateReset', () => true, { key }),
  preview: (key: string, jsx: string, settings: DocumentSettings, locale: string) =>
    run(doc.preview, 'adminDocumentTemplatePreview', raw => raw.pdfBase64 as string, {
      key,
      jsx,
      settings,
      locale,
    }),
};
