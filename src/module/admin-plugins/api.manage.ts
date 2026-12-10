import {
  AdoptMutation,
  client,
  ConfigGetQuery,
  ConfigSetMutation,
  PurgeDataMutation,
  RemoveMutation,
  RemoveUnknownMutation,
  SetStatusMutation,
  TablesQuery,
  UnknownQuery,
  UploadMutation,
} from './api.gql';
import type {
  IPluginAdoptResult,
  IPluginConfigGetResult,
  IPluginConfigSetResult,
  IPluginPurgeResult,
  IPluginRemoveResult,
  IPluginStatusResult,
  IPluginTablesResult,
  IPluginUnknownResult,
  IPluginUploadResult,
} from './types';

export const PluginManageApi = {
  remove: async (pluginId: string): Promise<IPluginRemoveResult> => {
    try {
      const response = (await client().mutate({
        mutation: RemoveMutation as never,
        variables: { pluginId },
      })) as { data?: { adminPluginRemove?: IPluginRemoveResult } };
      return response.data?.adminPluginRemove ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  setStatus: async (
    pluginId: string,
    status: 'active' | 'inactive'
  ): Promise<IPluginStatusResult> => {
    try {
      const response = (await client().mutate({
        mutation: SetStatusMutation as never,
        variables: { pluginId, status },
      })) as { data?: { adminPluginSetStatus?: IPluginStatusResult } };
      return response.data?.adminPluginSetStatus ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  upload: async (file: File): Promise<IPluginUploadResult> => {
    try {
      const response = (await client().mutate({
        mutation: UploadMutation as never,
        variables: { file: [file] },
      })) as { data?: { adminPluginUpload?: IPluginUploadResult } };
      return response.data?.adminPluginUpload ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Plugin folders on disk that are not registered yet. */
  unknown: async (): Promise<IPluginUnknownResult> => {
    try {
      const response = (await client().query({
        query: UnknownQuery as never,
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginUnknown?: IPluginUnknownResult } };
      return response.data?.adminPluginUnknown ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Registers an unknown folder as installed. */
  adopt: async (pluginId: string): Promise<IPluginAdoptResult> => {
    try {
      const response = (await client().mutate({
        mutation: AdoptMutation as never,
        variables: { pluginId },
      })) as { data?: { adminPluginAdopt?: IPluginAdoptResult } };
      return response.data?.adminPluginAdopt ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Deletes the files of an unknown folder. The registry is not touched. */
  removeUnknown: async (pluginId: string): Promise<IPluginRemoveResult> => {
    try {
      const response = (await client().mutate({
        mutation: RemoveUnknownMutation as never,
        variables: { pluginId },
      })) as { data?: { adminPluginRemoveUnknown?: IPluginRemoveResult } };
      return response.data?.adminPluginRemoveUnknown ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
  /** Deletes all stored data of a plugin. Works after removal too. Errors: `invalid_plugin_id`, `still_active`. */
  purgeData: async (pluginId: string): Promise<IPluginPurgeResult> => {
    try {
      const response = (await client().mutate({
        mutation: PurgeDataMutation as never,
        variables: { pluginId },
      })) as { data?: { adminPluginPurgeData?: IPluginPurgeResult } };
      return response.data?.adminPluginPurgeData ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
  /** Configuration schema and global values. Errors: `invalid_plugin_id`, `not_found`. */
  tables: async (pluginId: string): Promise<IPluginTablesResult> => {
    try {
      const response = (await client().query({
        query: TablesQuery as never,
        variables: { pluginId },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginTables?: IPluginTablesResult } };
      return response.data?.adminPluginTables ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
  configGet: async (pluginId: string): Promise<IPluginConfigGetResult> => {
    try {
      const response = (await client().query({
        query: ConfigGetQuery as never,
        variables: { pluginId },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginConfigGet?: IPluginConfigGetResult } };
      return response.data?.adminPluginConfigGet ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
  /** Stores the global values. Errors: `no_config`, `invalid_values`, `validation_failed` (+ `errors`). */
  configSet: async (pluginId: string, values: unknown): Promise<IPluginConfigSetResult> => {
    try {
      const response = (await client().mutate({
        mutation: ConfigSetMutation as never,
        variables: { pluginId, values: JSON.stringify(values) },
      })) as { data?: { adminPluginConfigSet?: IPluginConfigSetResult } };
      return response.data?.adminPluginConfigSet ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
};
