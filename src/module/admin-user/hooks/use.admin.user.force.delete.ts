import { useGraphQlGetter } from '@core/mesh';
import { errorKey, type MutationDocument } from '@module/admin/hooks/graphql.client';
import { useCallback, useState } from 'react';

import { AdminUserForceDeleteMutation } from '../graphql';

/** Force delete any user. Returns an error translation key, or null on success. */
export const useAdminUserForceDelete = () => {
  const getGraphql = useGraphQlGetter();
  const [deleting, setDeleting] = useState(false);

  const remove = useCallback(
    async (userId: string): Promise<string | null> => {
      setDeleting(true);
      try {
        const response = (await getGraphql().mutate({
          mutation: AdminUserForceDeleteMutation as MutationDocument,
          variables: { userId },
          errorPolicy: 'all',
        })) as { data?: { adminUserForceDelete?: { success?: boolean } | null }; errors?: unknown };
        if (response.data?.adminUserForceDelete?.success) return null;
        return errorKey(response.errors, 'error.delete');
      } catch (err) {
        return errorKey(err, 'error.delete');
      } finally {
        setDeleting(false);
      }
    },
    [getGraphql]
  );

  return { deleting, remove };
};
