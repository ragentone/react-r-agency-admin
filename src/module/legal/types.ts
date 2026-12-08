/** Admin view of a legal page (runtime `adminLegalPageList`). */
export interface ILegalPageItem {
  slug: string;
  /** Internal name – overview only, set at creation. */
  name: string;
  /** Title in the links menu and on the page. */
  title: string;
  /** Raw HTML (tokens `{{i18n:…}}` not filled). */
  content: string;
  /** Created by the system – cannot be deleted, only switched off. */
  isProtected: boolean;
  /** Off = hidden from the links menu. */
  isActive: boolean;
  updatedAt: string | null;
}

/** Result of one call: `ok` with data, or the error code (`slug`, `title`, `exists`, `network`, …). */
export type ILegalResult<T> = { ok: true; data: T } | { ok: false; error: string };
