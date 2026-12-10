import { errorKey } from '@module/admin/hooks/graphql.client';

/** Backend errors of the dynamic pages (runtime apps/site-page) → `admin-site:error.*`. */
const SITE_ERROR_KEYS = [
  ['site_page_slug_exists', 'error.slugExists'],
  ['site_page_slug_invalid', 'error.slugInvalid'],
  ['site_page_title_required', 'error.titleRequired'],
  ['site_page_title_too_long', 'error.titleTooLong'],
  ['site_page_summary_too_long', 'error.summaryTooLong'],
  ['site_page_content_too_long', 'error.contentTooLong'],
  ['site_page_not_found', 'error.pageMissing'],
  ['site_page_menu_order_invalid', 'error.menuOrderInvalid'],
  ['site_page_visibility_invalid', 'error.accessInvalid'],
  ['site_page_roles_invalid', 'error.accessInvalid'],
  ['site_page_canonical_invalid', 'error.canonicalInvalid'],
  ['site_page_blocks_too_many', 'error.blocksTooMany'],
  ['site_page_block_items_too_many', 'error.blockItemsTooMany'],
  ['site_page_block_type_invalid', 'error.blocksInvalid'],
  ['site_page_blocks_invalid', 'error.blocksInvalid'],
  ['site_page_image_too_large', 'error.imageTooLarge'],
  ['site_page_image', 'error.imageUpload'],
  ['mime', 'error.imageType'],
] as const;

export const siteErrorKey = (errors: unknown, fallback = 'error.save'): string =>
  errorKey(errors, fallback, SITE_ERROR_KEYS);
