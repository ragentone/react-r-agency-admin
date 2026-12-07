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
  query AdminShopMailGet($key: String!) {
    adminShopMailGet(key: $key) { ${RESULT} mail }
  }
`);
const PreviewQuery = parse(`
  query AdminShopMailPreview($key: String!, $values: JSON!) {
    adminShopMailPreview(key: $key, values: $values) { ${RESULT} preview }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopMailSave($key: String!, $values: JSON!) {
    adminShopMailSave(key: $key, values: $values) { ${RESULT} }
  }
`);
const ResetMutation = parse(`
  mutation AdminShopMailReset($key: String!) {
    adminShopMailReset(key: $key) { ${RESULT} }
  }
`);
const TestMutation = parse(`
  mutation AdminShopMailTest($key: String!, $values: JSON!, $email: String!) {
    adminShopMailTest(key: $key, values: $values, email: $email) { ${RESULT} }
  }
`);

/** Customer mail texts (`adminShopMail<Name>`). */
export const ShopMailApi = {
  list: () => run(ListQuery, 'adminShopMailList', raw => (raw.mails ?? []) as IShopMailRow[]),
  get: (key: string) =>
    run(GetQuery, 'adminShopMailGet', raw => raw.mail as IShopMailDetail, { key }),
  preview: (key: string, values: IShopMailDraft) =>
    run(PreviewQuery, 'adminShopMailPreview', raw => raw.preview as IShopMailPreview, {
      key,
      values,
    }),
  save: (key: string, values: IShopMailDraft) =>
    run(SaveMutation, 'adminShopMailSave', () => ({}), { key, values }),
  reset: (key: string) => run(ResetMutation, 'adminShopMailReset', () => ({}), { key }),
  test: (key: string, values: IShopMailDraft, email: string) =>
    run(TestMutation, 'adminShopMailTest', () => ({}), { key, values, email }),
};
