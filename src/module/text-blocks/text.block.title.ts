import { useTranslation } from 'react-i18next';

import type { ITextBlockItem } from './types';

const BASE_LOCALE = 'en';

/** Two-letter code of the admin language. */
export const useAdminLocale = (): string => {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage ?? i18n.language ?? BASE_LOCALE).slice(0, 2);
};

/** Text as one plain line (tags removed). */
const plain = (value?: string): string =>
  (value ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** Title in the admin language: its text, else English, else the stored title. */
export const textBlockTitle = (block: ITextBlockItem, locale: string): string =>
  plain(block.values[locale]) || plain(block.values[BASE_LOCALE]) || block.title;

/** Search in the key and in the title shown in the admin language. */
export const matchesTextBlock = (block: ITextBlockItem, query: string, locale: string): boolean => {
  const q = query.trim().toLowerCase();
  return !q || block.key.includes(q) || textBlockTitle(block, locale).toLowerCase().includes(q);
};
