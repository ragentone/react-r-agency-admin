/** One system mail in one language (`adminMailTemplateList`). */
export interface IMailTemplateItem {
  key: string;
  group: string;
  /** Origin: `system` (src/shared) or `apps` (src/apps). */
  from: 'system' | 'apps';
  locale: string;
  /** A row exists in the table. */
  stored: boolean;
  /** The admin changed the text. */
  customized: boolean;
}
