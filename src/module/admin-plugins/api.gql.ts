import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

export const ListQuery = parse(`
  query AdminPluginList($search: String) {
    adminPluginList(search: $search) { success error plugins }
  }
`);
export const UploadMutation = parse(`
  mutation AdminPluginUpload($file: [Upload]!) {
    adminPluginUpload(file: $file) { success error errors plugin }
  }
`);

export const SetStatusMutation = parse(`
  mutation AdminPluginSetStatus($pluginId: String!, $status: String!) {
    adminPluginSetStatus(pluginId: $pluginId, status: $status) { success error plugin }
  }
`);

export const RemoveMutation = parse(`
  mutation AdminPluginRemove($pluginId: String!) {
    adminPluginRemove(pluginId: $pluginId) { success error }
  }
`);

export const ReleasesQuery = parse(`
  query AdminPluginReleases($pluginId: String!) {
    adminPluginReleases(pluginId: $pluginId) { success error current releases }
  }
`);

export const ReleaseDeleteMutation = parse(`
  mutation AdminPluginReleaseDelete($pluginId: String!, $version: String!) {
    adminPluginReleaseDelete(pluginId: $pluginId, version: $version) { success error version }
  }
`);

export const SetScopeMutation = parse(`
  mutation AdminPluginSetScope($pluginId: String!, $scope: [String]!) {
    adminPluginSetScope(pluginId: $pluginId, scope: $scope) { success error errors scope }
  }
`);

export const CreateDraftMutation = parse(`
  mutation AdminPluginCreateDraft($name: String!, $scope: [String], $scopeProtected: Boolean) {
    adminPluginCreateDraft(name: $name, scope: $scope, scopeProtected: $scopeProtected) { success error errors plugin }
  }
`);

export const DeployDevMutation = parse(`
  mutation AdminPluginDeployDev($pluginId: String!, $bump: String!) {
    adminPluginDeployDev(pluginId: $pluginId, bump: $bump) { success error errors plugin }
  }
`);

export const BuildDevMutation = parse(`
  mutation AdminPluginBuildDev($pluginId: String!, $reinstall: Boolean) {
    adminPluginBuildDev(pluginId: $pluginId, reinstall: $reinstall) { success error errors synced }
  }
`);

export const InstallDevMutation = parse(`
  mutation AdminPluginInstallDev($pluginId: String!) {
    adminPluginInstallDev(pluginId: $pluginId) { success error errors }
  }
`);

export const DownloadQuery = parse(`
  query AdminPluginDownload($pluginId: String!) {
    adminPluginDownload(pluginId: $pluginId) { success error filename data }
  }
`);

export const FilesQuery = parse(`
  query AdminPluginFiles($pluginId: String!) {
    adminPluginFiles(pluginId: $pluginId) { success error files }
  }
`);
export const FileReadQuery = parse(`
  query AdminPluginFileRead($pluginId: String!, $path: String!) {
    adminPluginFileRead(pluginId: $pluginId, path: $path) { success error path content }
  }
`);
export const FileWriteMutation = parse(`
  mutation AdminPluginFileWrite($pluginId: String!, $path: String!, $content: String!) {
    adminPluginFileWrite(pluginId: $pluginId, path: $path, content: $content) { success error errors }
  }
`);

export const UnknownQuery = parse(`
  query AdminPluginUnknown {
    adminPluginUnknown { success error plugins }
  }
`);
export const AdoptMutation = parse(`
  mutation AdminPluginAdopt($pluginId: String!) {
    adminPluginAdopt(pluginId: $pluginId) { success error errors plugin }
  }
`);
export const RemoveUnknownMutation = parse(`
  mutation AdminPluginRemoveUnknown($pluginId: String!) {
    adminPluginRemoveUnknown(pluginId: $pluginId) { success error }
  }
`);

export const PurgeDataMutation = parse(`
  mutation AdminPluginPurgeData($pluginId: String!) {
    adminPluginPurgeData(pluginId: $pluginId) { success error deleted }
  }
`);

export const TablesQuery = parse(`
  query AdminPluginTables($pluginId: String!) {
    adminPluginTables(pluginId: $pluginId) { success error tables }
  }
`);
export const ConfigGetQuery = parse(`
  query AdminPluginConfigGet($pluginId: String!) {
    adminPluginConfigGet(pluginId: $pluginId) { success error fields values }
  }
`);
export const ConfigSetMutation = parse(`
  mutation AdminPluginConfigSet($pluginId: String!, $values: String!) {
    adminPluginConfigSet(pluginId: $pluginId, values: $values) { success error values errors }
  }
`);

export const client = () => getMeshClient().graphql();
