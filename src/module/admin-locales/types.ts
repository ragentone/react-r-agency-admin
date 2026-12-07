/** One language, as the runtime lists it (`adminLocaleList`). */
export interface ILocaleItem {
  code: string;
  name: string;
  active: boolean;
  isBase: boolean;
  timezone: string;
}

/** Result of `adminLocaleList`: all languages (base first) and the time zone. */
export interface ILocaleList {
  locales: ILocaleItem[];
  timezone: string;
}

/** Result of an admin call: data on success, otherwise a translation key of the error. */
export type LocaleResult<T> =
  { ok: true; data: T } | { ok: false; error: string; field?: string | null };
