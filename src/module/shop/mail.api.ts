import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopMailDetail, IShopMailDraft, IShopMailPreview, IShopMailRow } from './mail.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopMailList {
    adminShopMailList { ${RESULT} mails }
  }
`);
const GetQuery = parse(`
  query AdminShopMailGet($key: String!, $locale: String) {
    adminShopMailGet(key: $key, locale: $locale) { ${RESULT} mail }
  }
`);
const PreviewQuery = parse(`
  query AdminShopMailPreview($key: String!, $locale: String, $values: JSON!) {
    adminShopMailPreview(key: $key, locale: $locale, values: $values) { ${RESULT} preview }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopMailSave($key: String!, $locale: String, $values: JSON!) {
    adminShopMailSave(key: $key, locale: $locale, values: $values) { ${RESULT} }
  }
`);
const ResetMutation = parse(`
  mutation AdminShopMailReset($key: String!, $locale: String) {
    adminShopMailReset(key: $key, locale: $locale) { ${RESULT} }
  }
`);
const TestMutation = parse(`
  mutation AdminShopMailTest($key: String!, $locale: String, $values: JSON!, $email: String!) {
    adminShopMailTest(key: $key, locale: $locale, values: $values, email: $email) { ${RESULT} }
  }
`);

/** Customer mail texts (`adminShopMail<Name>`), every key in every language. */
export const ShopMailApi = {
  list: () => run(ListQuery, 'adminShopMailList', raw => (raw.mails ?? []) as IShopMailRow[]),
  get: (key: string, locale: string) =>
    run(GetQuery, 'adminShopMailGet', raw => raw.mail as IShopMailDetail, { key, locale }),
  preview: (key: string, locale: string, values: IShopMailDraft) =>
    run(PreviewQuery, 'adminShopMailPreview', raw => raw.preview as IShopMailPreview, {
      key,
      locale,
      values,
    }),
  save: (key: string, locale: string, values: IShopMailDraft) =>
    run(SaveMutation, 'adminShopMailSave', () => ({}), { key, locale, values }),
  reset: (key: string, locale: string) =>
    run(ResetMutation, 'adminShopMailReset', () => ({}), { key, locale }),
  test: (key: string, locale: string, values: IShopMailDraft, email: string) =>
    run(TestMutation, 'adminShopMailTest', () => ({}), { key, locale, values, email }),
};
