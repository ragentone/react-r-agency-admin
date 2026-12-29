/** One Markdown doc of the runtime `docs/` folder (`adminSystemDocsList`). */
export interface IAdminDoc {
  slug: string;
  title: string;
  content: string;
  /** ISO date; missing with an older runtime. */
  createdAt?: string;
  updatedAt?: string;
}
