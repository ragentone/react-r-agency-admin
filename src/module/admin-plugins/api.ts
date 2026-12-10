import { PluginCatalogApi } from './api.catalog';
import { PluginFilesApi } from './api.files';
import { PluginManageApi } from './api.manage';

/** Facade over the plugin GraphQL calls, split by area (see api.*.ts). */
export const PluginApi = {
  ...PluginCatalogApi,
  ...PluginFilesApi,
  ...PluginManageApi,
};
