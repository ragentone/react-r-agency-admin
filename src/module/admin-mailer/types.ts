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
}
