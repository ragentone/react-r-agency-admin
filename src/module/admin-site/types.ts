import type { PageBlock } from './blocks/types';

/** Who may see a page (backend `SITE_PAGE_VISIBILITIES`). */
export type SitePageVisibility = 'all' | 'authenticated';
/** `route` = inside the app layout (menu stays visible), `fullscreen` = whole screen. */
export type SitePageDisplayMode = 'route' | 'fullscreen';

/** Dynamic page as sent by the backend (`ISitePageData`). */
export interface ISitePage {
  id: string;
  slug: string;
  title: string;
  summary: string;
  /** Sanitized HTML of older pages (before blocks) – empty in `adminPageList`. */
  content: string;
  /** Building blocks – empty in `adminPageList`. */
  blocks: PageBlock[];
  published: boolean;
  publishedAt: string | null;
  /** Listed in the "Pages" group of the main menu (when published). */
  showInMenu: boolean;
  /** Search engines may index it (`index` meta + sitemap). */
  seoIndex: boolean;
  /** Preview image for search results / social media ('' = first image of the blocks). */
  seoImage: string;
  /** Canonical address ('' = own url). */
  seoCanonical: string;
  /** Position in the menu group – lower first. */
  menuOrder: number;
  /** `all` = everybody, `authenticated` = signed-in users only. */
  visibility: SitePageVisibility;
  /** `authenticated`: one of these roles is required (empty = every signed-in user). */
  roles: string[];
  /** How the page opens: inside the layout (`route`) or fullscreen. */
  displayMode: SitePageDisplayMode;
  createdBy: string;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ISitePageValues {
  slug: string;
  title: string;
  summary: string;
  content: string;
  blocks: PageBlock[];
  published: boolean;
  showInMenu: boolean;
  seoIndex: boolean;
  /** Preview image for search results / social media ('' = first image of the blocks). */
  seoImage: string;
  /** Canonical address ('' = own url). */
  seoCanonical: string;
  menuOrder: number;
  visibility: SitePageVisibility;
  roles: string[];
  displayMode: SitePageDisplayMode;
}

/** Entry of the "Pages" group in the main menu (`sitePageMenu`). */
export interface ISitePageMenuItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  menuOrder: number;
}

/** Result of create / update / delete – `error` is a key of the `admin` namespace. */
export interface ISitePageResult {
  ok: boolean;
  page?: ISitePage;
  error?: string;
}
