import { blocksFromPage } from './blocks';
import type { ISitePage, ISitePageValues } from './types';

export const EMPTY_PAGE_VALUES: ISitePageValues = {
  title: '',
  slug: '',
  summary: '',
  content: '',
  blocks: [],
  published: false,
  showInMenu: true,
  seoIndex: true,
  seoImage: '',
  seoCanonical: '',
  menuOrder: 0,
  visibility: 'all',
  displayMode: 'route',
  roles: [],
};

/** Form values of a loaded page (older pages: the HTML content becomes the first text block). */
export const valuesFromPage = (page: ISitePage | null): ISitePageValues =>
  page
    ? {
        title: page.title,
        slug: page.slug,
        summary: page.summary,
        content: '',
        blocks: blocksFromPage(page),
        published: page.published,
        showInMenu: page.showInMenu ?? true,
        seoIndex: page.seoIndex ?? true,
        seoImage: page.seoImage ?? '',
        seoCanonical: page.seoCanonical ?? '',
        menuOrder: page.menuOrder ?? 0,
        visibility: page.visibility ?? 'all',
        displayMode: page.displayMode ?? 'route',
        roles: page.roles ?? [],
      }
    : EMPTY_PAGE_VALUES;

/** What goes to the backend: trimmed, blocks replace the old HTML content. */
export const valuesToSubmit = (values: ISitePageValues): ISitePageValues => ({
  ...values,
  title: values.title.trim(),
  slug: values.slug.replace(/-+$/g, ''),
  summary: values.summary.trim(),
  content: '',
  seoCanonical: values.seoCanonical.trim(),
  roles: values.visibility === 'authenticated' ? values.roles : [],
});
