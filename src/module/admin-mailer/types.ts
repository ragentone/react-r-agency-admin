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
}
