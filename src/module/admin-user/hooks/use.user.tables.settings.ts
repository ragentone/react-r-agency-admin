import { useGraphQlGetter } from '@core/mesh';
import type { MutationDocument, QueryDocument } from '@module/admin/hooks/graphql.client';
import { useCallback, useEffect, useState } from 'react';

import { UserTablesSettingsQuery, UserTablesSettingsSetMutation } from '../graphql/user.tables';

export interface IUserTablesSettings {
  enabled: boolean;
  maxPerUser: number;
}

interface IApiResult {
  success: boolean;
  error: string | null;
  data: IUserTablesSettings | null;
}

/** Dynamic user tables: on/off and the limit per user. Saves at once. */
export const useUserTablesSettings = () => {
  const getGraphql = useGraphQlGetter();
  const [settings, setSettings] = useState<IUserTablesSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    getGraphql()
      .query({
        query: UserTablesSettingsQuery as QueryDocument,
        variables: { input: {} },
        fetchPolicy: 'no-cache',
      })
      .then(response => {
        const result = (response.data as { userTablesSettingsGet?: IApiResult } | undefined)
          ?.userTablesSettingsGet;
        if (!alive) return;
        if (!result?.success || !result.data) throw new Error('user tables settings');
        setSettings(result.data);
        setError(false);
      })
      .catch(err => {
        console.warn('[admin] user tables settings', err);
        if (alive) setError(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [getGraphql]);

  /** Stores the given values. Returns `true` when the server accepted them. */
  const save = useCallback(
    async (next: Partial<IUserTablesSettings>): Promise<boolean> => {
      setSaving(true);
      try {
        const response = await getGraphql().mutate({
          mutation: UserTablesSettingsSetMutation as MutationDocument,
          variables: { input: next },
        });
        const result = (response.data as { userTablesSettingsSet?: IApiResult } | undefined)
          ?.userTablesSettingsSet;
        if (!result?.success || !result.data) return false;
        setSettings(result.data);
        return true;
      } catch (err) {
        console.warn('[admin] user tables settings save', err);
        return false;
      } finally {
        setSaving(false);
      }
    },
    [getGraphql]
  );

  return { settings, loading, saving, error, save };
};
