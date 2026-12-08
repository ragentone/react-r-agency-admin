/** One system mail (`adminMailTemplateList`). */
export interface IMailTemplateItem {
  key: string;
  group: string;
  /** Origin: `system` (src/shared) or `apps`. */
  from: 'system' | 'apps';
  /** The JSX file differs from the original in the repo. */
  customized: boolean;
}

/** One mail with the source of its JSX file (`adminMailTemplateGet`). */
export interface IMailTemplateDetail extends IMailTemplateItem {
  /** Path of the JSX file, relative to src. */
  path: string;
  /** Body as JSX (null = the JSX file is used). */
  jsx: string | null;
  source: string;
  placeholders: IMailPlaceholder[];
  /** Subject: a text or a translation key. */
  subject: string | null;
  /** Text keys of the mail's namespace with their German text. */
  translations: ITranslationEntry[];
}

/** One text key of a namespace, for `t('…')` completion. */
export interface ITranslationEntry {
  key: string;
  text: string;
}

/** A value the mail reads from its context, from the `placeholders` of its mails.json entry. */
export interface IMailPlaceholder {
  name: string;
  label: string;
  description: string;
  required: boolean;
  /** Sub-fields of an object placeholder (e.g. `bankDetails.iban`). */
  fields?: string[];
}

/** One problem of a JSX body, with its position in the text. */
export interface IJsxError {
  message: string;
  line: number;
  column: number;
}

/** Result of a JSX operation: problems come back as `errors`. */
export interface IJsxResult {
  success: boolean;
  error?: string | null;
  field?: string | null;
  errors?: IJsxError[];
}

/** Mail settings (`adminMailSettingsGet`): sender, company and imprint. */
export interface IMailSettings {
  senderName: string;
  replyTo: string;
  companyName: string;
  addressLines: string[];
  vatId: string;
}
