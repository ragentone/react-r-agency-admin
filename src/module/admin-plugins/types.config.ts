export type PluginConfigPrimitive = string | number | boolean;

/** Configuration values of one scope, keyed by field key. */
export type PluginConfigValues = Record<string, PluginConfigPrimitive>;

/** Plain text, or one text per language (mirror of runtime `PluginConfigText`). */
export type PluginConfigText = string | Partial<Record<'de' | 'en' | 'ru', string>>;

/** Field of a plugin configuration (mirror of runtime `shared/plugin/plugin.config.schema.ts`). */
export interface IPluginConfigField {
  key: string;
  type: 'string' | 'text' | 'number' | 'boolean' | 'select' | 'html' | 'code';
  label?: PluginConfigText;
  help?: PluginConfigText;
  required?: boolean;
  public?: boolean;
  roles?: string[];
  showIf?: { key: string; equals: PluginConfigPrimitive };
  default?: PluginConfigPrimitive;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  min?: number;
  max?: number;
  options?: string[];
  /** Toolbar preset of the HTML editor (`html` fields). Default on the admin side: 'basic'. */
  preset?: 'none' | 'minimal' | 'basic' | 'full';
  /** Highlighting of a `code` field. Default: 'text'. */
  language?: 'text' | 'json' | 'javascript' | 'css' | 'markdown';
}

/** Problem with one value. `code` is translated (`plugins.config.errors.<code>`), `key` is empty for the whole form. */
export interface IPluginConfigError {
  key: string;
  /** Text from a custom validator; shown instead of the translation of `code`. */
  message?: string;
  code: string;
  params?: Record<string, string | number> | null;
}

/** Result of `adminPluginConfigGet`. */
export interface IPluginConfigGetResult {
  success: boolean;
  error?: string | null;
  fields?: IPluginConfigField[] | null;
  values?: PluginConfigValues | null;
}

/** Result of `adminPluginConfigSet`. `errors` only with `validation_failed`. */
export interface IPluginConfigSetResult {
  success: boolean;
  error?: string | null;
  values?: PluginConfigValues | null;
  errors?: IPluginConfigError[] | null;
}

/** Field types of a plugin table (`PLUGIN_TABLE_FIELD_TYPES` in runtime). */
export type PluginTableFieldType =
  'string' | 'text' | 'integer' | 'number' | 'boolean' | 'date' | 'json';

/** A field with options. A plain type name is the short form. */
export interface IPluginFieldSpec {
  type: PluginTableFieldType;
  /** Old column name (rename or cast). */
  from?: string;
  required?: boolean;
  default?: unknown;
}

/** Table definition a plugin backend declares with `definePluginRepo` (`IPluginTableDefinition` in runtime). */
export interface IPluginTableDefinition {
  name: string;
  fields: Record<string, PluginTableFieldType | IPluginFieldSpec>;
  /** Adds an `ownerId` column. */
  owner?: boolean;
}

/** Result of `adminPluginTables`. */
export interface IPluginTablesResult {
  success: boolean;
  error?: string | null;
  tables?: IPluginTableDefinition[] | null;
}

/** One release ZIP in the `dist/` folder of a development project (`adminPluginReleases`). */
