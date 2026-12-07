/** Text blocks – only `admin:user` (route guard + runtime `adminTextBlock*`). */
export const ADMIN_TEXT_BLOCKS_ROUTE = '/admin/text-blocks';
export const TEXT_BLOCKS_ADMIN_ROLES = 'admin:user';

/** Same as the runtime (`shared/text-block/types.ts`). */
export const TEXT_BLOCK_TYPES = ['text', 'longText', 'html'] as const;
export const TEXT_BLOCK_LIMITS = { text: 200, longText: 2000, html: 20000 } as const;
export const TEXT_BLOCK_KEY_MAX = 120;
export const TEXT_BLOCK_TITLE_MAX = 120;
export const TEXT_BLOCK_KEY_PATTERN = /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/;
export const TEXT_BLOCK_LOCALES = ['de', 'en', 'ru'] as const;
export const TEXT_BLOCK_SOURCE_LOCALE = 'de';
