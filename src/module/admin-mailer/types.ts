/** One system mail in one language (`adminMailTemplateList`). */
export interface IMailTemplateItem {
  key: string;
  group: string;
  /** Origin: `system` (src/shared) or `apps`. */
  from: 'system' | 'apps';
  locale: string;
  /** A row exists in the table. */
  stored: boolean;
  /** The admin changed the text. */
  customized: boolean;
}

/** A placeholder from the mail file (`config.placeholder`). */
export interface IMailPlaceholder {
  name: string;
  label: string;
  description: string;
}

/** Building blocks of a mail, same list as the backend. */
export const BLOCK_TYPES = [
  'heading',
  'text',
  'muted',
  'callout',
  'button',
  'divider',
  'html',
] as const;
export type MailBlockType = (typeof BLOCK_TYPES)[number];

export interface IMailBlock {
  id: string;
  type: MailBlockType;
  text?: string;
  label?: string;
  url?: string;
  html?: string;
}

/** What the editor changes: subject, preheader and the blocks of the body. */
export interface IMailTemplateDraft {
  subject: string;
  preheader: string;
  blocks: IMailBlock[];
}
