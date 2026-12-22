import { useGraphQlGetter } from '@core/mesh';
import { errorKey, type MutationDocument } from '@module/admin/hooks/graphql.client';
import { useCallback, useState } from 'react';

import { AdminUserTestPushMutation } from '../graphql/push';

export interface ITestPushResult {
  web: number;
  app: number;
  /** Why the app got nothing: `disabled`, `no_device`, `signed_out`, `rejected`. */
  reason: string | null;
}

type Data = (ITestPushResult & { success?: boolean }) | null;

/** Sends a test push. Returns the delivery report, or an error translation key. */
export const useAdminUserTestPush = () => {
  const getGraphql = useGraphQlGetter();
  const [sending, setSending] = useState(false);

  const send = useCallback(
    async (userId: string, message: string): Promise<ITestPushResult | string> => {
      const fallback = 'users.testPush.failed';
      setSending(true);
      try {
        const response = (await getGraphql().mutate({
          mutation: AdminUserTestPushMutation as MutationDocument,
          variables: { userId, message },
          errorPolicy: 'all',
        })) as { data?: { adminUserTestPush?: Data }; errors?: unknown };
        const result = response.data?.adminUserTestPush;
        return result?.success ? result : errorKey(response.errors, fallback);
      } catch (err) {
        return errorKey(err, fallback);
      } finally {
        setSending(false);
      }
    },
    [getGraphql]
  );

  return { sending, send };
};
