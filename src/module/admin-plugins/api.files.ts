import { client,FileReadQuery, FilesQuery, FileWriteMutation } from './api.gql';
import type { IPluginFileReadResult, IPluginFilesResult, IPluginFileWriteResult } from './types';

export const PluginFilesApi = {
  files: async (pluginId: string): Promise<IPluginFilesResult> => {
    try {
      const response = (await client().query({
        query: FilesQuery as never,
        variables: { pluginId },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginFiles?: IPluginFilesResult } };
      return response.data?.adminPluginFiles ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  readFile: async (pluginId: string, path: string): Promise<IPluginFileReadResult> => {
    try {
      const response = (await client().query({
        query: FileReadQuery as never,
        variables: { pluginId, path },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginFileRead?: IPluginFileReadResult } };
      return response.data?.adminPluginFileRead ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  writeFile: async (
    pluginId: string,
    path: string,
    content: string
  ): Promise<IPluginFileWriteResult> => {
    try {
      const response = (await client().mutate({
        mutation: FileWriteMutation as never,
        variables: { pluginId, path, content },
      })) as { data?: { adminPluginFileWrite?: IPluginFileWriteResult } };
      return response.data?.adminPluginFileWrite ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },
};
