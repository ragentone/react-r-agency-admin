import {
  BuildDevMutation,
  client,
  CreateDraftMutation,
  DeployDevMutation,
  DownloadQuery,
  InstallDevMutation,
  ListQuery,
  ReleaseDeleteMutation,
  ReleasesQuery,
  SetScopeMutation,
} from './api.gql';
import type {
  IPluginCreateResult,
  IPluginDeployResult,
  IPluginDownloadResult,
  IPluginListResult,
  IPluginReleaseDeleteResult,
  IPluginReleasesResult,
  IPluginScopeResult,
  PluginScope,
} from './types';
import type { PluginBump } from './version';

export const PluginCatalogApi = {
  list: async (search?: string): Promise<IPluginListResult> => {
    try {
      const response = (await client().query({
        query: ListQuery as never,
        variables: { search },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginList?: IPluginListResult } };
      return response.data?.adminPluginList ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Release ZIPs in `dist/` of a development plugin, newest first. */
  releases: async (pluginId: string): Promise<IPluginReleasesResult> => {
    try {
      const response = (await client().query({
        query: ReleasesQuery as never,
        variables: { pluginId },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginReleases?: IPluginReleasesResult } };
      return response.data?.adminPluginReleases ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Deletes one release ZIP. The version in plugin.json is refused by the backend. */
  releaseDelete: async (pluginId: string, version: string): Promise<IPluginReleaseDeleteResult> => {
    try {
      const response = (await client().mutate({
        mutation: ReleaseDeleteMutation as never,
        variables: { pluginId, version },
      })) as { data?: { adminPluginReleaseDelete?: IPluginReleaseDeleteResult } };
      return response.data?.adminPluginReleaseDelete ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  setScope: async (pluginId: string, scope: PluginScope[]): Promise<IPluginScopeResult> => {
    try {
      const response = (await client().mutate({
        mutation: SetScopeMutation as never,
        variables: { pluginId, scope },
      })) as { data?: { adminPluginSetScope?: IPluginScopeResult } };
      return response.data?.adminPluginSetScope ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  createDraft: async (input: {
    name: string;
    scope: Array<'frontend' | 'admin'>;
    scopeProtected?: boolean;
  }): Promise<IPluginCreateResult> => {
    try {
      const response = (await client().mutate({
        mutation: CreateDraftMutation as never,
        variables: input,
      })) as { data?: { adminPluginCreateDraft?: IPluginCreateResult } };
      return response.data?.adminPluginCreateDraft ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Development only: build, install the new version and activate it on this server. */
  deployDev: async (pluginId: string, bump: PluginBump): Promise<IPluginDeployResult> => {
    try {
      const response = (await client().mutate({
        mutation: DeployDevMutation as never,
        variables: { pluginId, bump },
      })) as { data?: { adminPluginDeployDev?: IPluginDeployResult } };
      return response.data?.adminPluginDeployDev ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Runs `npm run build` in the development project. Changes no version. */
  buildDev: async (pluginId: string, reinstall = false): Promise<IPluginDeployResult> => {
    try {
      const response = (await client().mutate({
        mutation: BuildDevMutation as never,
        variables: { pluginId, reinstall },
      })) as { data?: { adminPluginBuildDev?: IPluginDeployResult } };
      return response.data?.adminPluginBuildDev ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Starts `npm install` in the development project. Runs in the background; the result comes as admin notice. */
  installDev: async (pluginId: string): Promise<IPluginDeployResult> => {
    try {
      const response = (await client().mutate({
        mutation: InstallDevMutation as never,
        variables: { pluginId },
      })) as { data?: { adminPluginInstallDev?: IPluginDeployResult } };
      return response.data?.adminPluginInstallDev ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** The installed version as ZIP (base64). */
  download: async (pluginId: string): Promise<IPluginDownloadResult> => {
    try {
      const response = (await client().query({
        query: DownloadQuery as never,
        variables: { pluginId },
        fetchPolicy: 'no-cache',
      })) as { data?: { adminPluginDownload?: IPluginDownloadResult } };
      return response.data?.adminPluginDownload ?? { success: false, error: 'unknown' };
    } catch (error) {
      console.warn('[admin-plugins]', (error as Error)?.message);
      return { success: false, error: 'unknown' };
    }
  },

  /** Editable files of a development project. */
};
