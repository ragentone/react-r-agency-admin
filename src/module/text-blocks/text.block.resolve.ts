import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { ITextBlockItem } from './types';
import { useTextBlocks } from './use.text.blocks';

/** `{{i18n:key}}` – same pattern as the runtime (`shared/text-block/utils/tokens.ts`). */
const TOKEN = /\{\{i18n:([a-z0-9]+(?:[.-][a-z0-9]+)*)\}\}/g;
const BASE_LOCALE = 'en';
const MAX_DEPTH = 3;

/**
 * Puts the text of every `{{i18n:key}}` into a value, in `locale` with English as fallback.
 * Unknown keys stay as they are, so a missing block is visible. Nested tokens up to 3 levels.
 */
export const resolveTextBlocks = (
  value: string,
  blocks: Map<string, ITextBlockItem>,
  locale: string,
  depth = 0
): string =>
  depth >= MAX_DEPTH || !value?.includes('{{i18n:')
    ? value
    : value.replace(TOKEN, (token, key: string) => {
        const block = blocks.get(key);
        const text = block?.values[locale] || block?.values[BASE_LOCALE];
        return text ? resolveTextBlocks(text, blocks, locale, depth + 1) : token;
      });

/** Display helper for admin lists: `text(value)` shows text blocks in the admin language. */
export const useTextBlockText = () => {
  const { i18n } = useTranslation();
  const { blocks } = useTextBlocks();
  const byKey = useMemo(() => new Map(blocks.map(block => [block.key, block])), [blocks]);
  const locale = (i18n.resolvedLanguage ?? i18n.language ?? BASE_LOCALE).slice(0, 2);
  return useCallback((value: string) => resolveTextBlocks(value, byKey, locale), [byKey, locale]);
};
