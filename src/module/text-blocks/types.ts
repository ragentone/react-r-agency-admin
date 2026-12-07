import type { TEXT_BLOCK_TYPES } from './const';

export type TextBlockType = (typeof TEXT_BLOCK_TYPES)[number];
/** Language code of an active runtime locale (see admin-locales). */
export type TextBlockLocale = string;
export type TextBlockVisibility = 'internal' | 'public';
export type TextBlockState = 'missing' | 'current' | 'stale';

/** Settings of a block; the same for all languages. */
export interface ITextBlockMeta {
  title: string;
  type: TextBlockType;
  visibility: TextBlockVisibility;
}

/** One block from `adminTextBlockList`. */
export interface ITextBlockItem extends ITextBlockMeta {
  key: string;
  namespace: string;
  /** Text of every language, the base language (English) included. */
  values: Record<string, string>;
  states: Record<string, TextBlockState>;
}

export type ITextBlockResult<T> =
  { ok: true; data: T } | { ok: false; error: string; field?: string | null };
