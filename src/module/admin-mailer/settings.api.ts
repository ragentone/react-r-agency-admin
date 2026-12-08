import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import { run } from './api';
import type { IJsxResult, IMailSettings } from './types';

const RESULT = 'success error field';
const doc = {
  get: parse(`query AdminMailSettingsGet { adminMailSettingsGet { ${RESULT} settings } }`),
  save: parse(`
    mutation AdminMailSettingsSave($settings: String!) {
      adminMailSettingsSave(settings: $settings) { ${RESULT} settings }
    }`),
  smtp: parse(`query AdminMailSmtpCheck { adminMailSmtpCheck { ${RESULT} } }`),
  test: parse(`
    mutation AdminMailSettingsTest($email: String!) {
      adminMailSettingsTest(email: $email) { ${RESULT} }
    }`),
};

const client = () => getMeshClient().graphql();

/** Mail settings and the SMTP checks (`adminMailSettings<Name>`, `adminMailSmtpCheck`). */
export const MailSettingsApi = {
  get: () =>
    run<IJsxResult & { settings?: IMailSettings }>(
      () => client().query({ query: doc.get as never, fetchPolicy: 'no-cache' }),
      'adminMailSettingsGet'
    ),
  save: (settings: IMailSettings) =>
    run<IJsxResult & { settings?: IMailSettings }>(
      () =>
        client().mutate({
          mutation: doc.save as never,
          variables: { settings: JSON.stringify(settings) },
        }),
      'adminMailSettingsSave'
    ),
  smtpCheck: () =>
    run<IJsxResult>(
      () => client().query({ query: doc.smtp as never, fetchPolicy: 'no-cache' }),
      'adminMailSmtpCheck'
    ),
  test: (email: string) =>
    run<IJsxResult>(
      () => client().mutate({ mutation: doc.test as never, variables: { email } }),
      'adminMailSettingsTest'
    ),
};
