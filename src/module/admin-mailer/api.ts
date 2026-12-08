import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

import type { IMailTemplateItem } from './types';

const doc = parse(`query AdminMailTemplateList { adminMailTemplateList { success error mails } }`);

interface IListResult {
  success: boolean;
  error?: string | null;
  mails?: IMailTemplateItem[];
}

/** System mail texts in every language (`adminMailTemplateList`). */
export const MailTemplateApi = {
  list: async (): Promise<IListResult> => {
    try {
      const response = (await getMeshClient()
        .graphql()
        .query({ query: doc as never, fetchPolicy: 'no-cache' })) as {
        data?: { adminMailTemplateList?: IListResult | null };
      };
      return response.data?.adminMailTemplateList ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-mailer]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
};
