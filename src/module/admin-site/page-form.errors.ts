import type { TFunction } from 'i18next';

import { SITE_PAGE_BLOCKS_MAX } from './blocks';
import {
  SITE_PAGE_MENU_ORDER_MAX,
  SITE_PAGE_MENU_ORDER_MIN,
  SITE_PAGE_SLUG_PATTERN,
  SITE_PAGE_SUMMARY_MAX,
  SITE_PAGE_TITLE_MAX,
} from './const';
import type { ISitePageValues } from './types';

export interface IPageFormErrors {
  title: string | null;
  slug: string | null;
  canonical: string | null;
  summary: string | null;
  content: string | null;
  menuOrder: string | null;
  invalid: boolean;
}

/** Client-side checks, same limits as the backend. Messages are already translated. */
export const validatePageForm = (values: ISitePageValues, t: TFunction): IPageFormErrors => {
  const title = values.title.trim();
  const slug = values.slug.replace(/-+$/g, '');
  const errors = {
    title: !title
      ? t('pages.form.titleRequired')
      : title.length > SITE_PAGE_TITLE_MAX
        ? t('pages.form.tooLong', { max: SITE_PAGE_TITLE_MAX })
        : null,
    slug: !slug
      ? t('pages.form.slugRequired')
      : !SITE_PAGE_SLUG_PATTERN.test(slug)
        ? t('error.slugInvalid')
        : null,
    canonical:
      values.seoCanonical.trim() && !/^https?:\/\/\S+$/i.test(values.seoCanonical.trim())
        ? t('pages.form.seoCanonicalInvalid')
        : null,
    summary:
      values.summary.trim().length > SITE_PAGE_SUMMARY_MAX
        ? t('pages.form.tooLong', { max: SITE_PAGE_SUMMARY_MAX })
        : null,
    content:
      values.blocks.length > SITE_PAGE_BLOCKS_MAX
        ? t('blocks.full', { max: SITE_PAGE_BLOCKS_MAX })
        : null,
    menuOrder:
      !Number.isInteger(values.menuOrder) ||
      values.menuOrder < SITE_PAGE_MENU_ORDER_MIN ||
      values.menuOrder > SITE_PAGE_MENU_ORDER_MAX
        ? t('error.menuOrderInvalid')
        : null,
  };
  return { ...errors, invalid: Object.values(errors).some(Boolean) };
};
