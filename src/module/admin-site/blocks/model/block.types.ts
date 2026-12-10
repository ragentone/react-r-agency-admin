import type { PageBlockData } from '@core/blocks/types.ts';

import type {
  ICardsBlockData,
  ICountdownBlockData,
  ICtaBlockData,
  IFaqBlockData,
  IHeroBlockData,
  INoticeBlockData,
  IQuoteBlockData,
  IStatsBlockData,
  IStepsBlockData,
  ITabsBlockData,
  ITextBlockData,
} from './content.types';
import type {
  IChartBlockData,
  ICodeBlockData,
  IColumnsBlockData,
  ICompareBlockData,
  IContactBlockData,
  IDividerBlockData,
  IDownloadsBlockData,
  IEventBlockData,
  IMapBlockData,
  IPricingBlockData,
  ITableBlockData,
  ITimelineBlockData,
  ITocBlockData,
} from './layout.types';
import type {
  ICarouselBlockData,
  IImageBlockData,
  ISplitBlockData,
  IVideoBlockData,
} from './media.types';

export interface ISitePageBlockDataMap {
  hero: IHeroBlockData;
  text: ITextBlockData;
  image: IImageBlockData;
  split: ISplitBlockData;
  cards: ICardsBlockData;
  notice: INoticeBlockData;
  cta: ICtaBlockData;
  faq: IFaqBlockData;
  quote: IQuoteBlockData;
  code: ICodeBlockData;
  video: IVideoBlockData;
  carousel: ICarouselBlockData;
  compare: ICompareBlockData;
  chart: IChartBlockData;
  map: IMapBlockData;
  pricing: IPricingBlockData;
  timeline: ITimelineBlockData;
  event: IEventBlockData;
  divider: IDividerBlockData;
  stats: IStatsBlockData;
  steps: IStepsBlockData;
  tabs: ITabsBlockData;
  countdown: ICountdownBlockData;
  table: ITableBlockData;
  contact: IContactBlockData;
  downloads: IDownloadsBlockData;
  columns: IColumnsBlockData;
  toc: ITocBlockData;
}

export type SitePageBlockType = keyof ISitePageBlockDataMap;

/** Who sees a block (same as the backend) – missing `access` = everybody. */
export const SITE_PAGE_BLOCK_VISIBILITIES = ['all', 'guests', 'authenticated'] as const;
export type SitePageBlockVisibility = (typeof SITE_PAGE_BLOCK_VISIBILITIES)[number];

export interface IBlockAccess {
  visibility: SitePageBlockVisibility;
  /** `authenticated` only: one of these roles (empty = every signed-in user). */
  roles: string[];
}

/** Block width (same as the backend) – missing = default of the type (column; banner: full). */
export const SITE_PAGE_BLOCK_WIDTHS = ['column', 'wide', 'full'] as const;
export type SitePageBlockWidth = (typeof SITE_PAGE_BLOCK_WIDTHS)[number];

/** Background band of a block (same as the backend) – missing = page background. */
export const SITE_PAGE_BLOCK_BACKGROUNDS = ['muted', 'inverted'] as const;
export type SitePageBlockBackground = (typeof SITE_PAGE_BLOCK_BACKGROUNDS)[number];

export type SitePageBlockOf<T extends SitePageBlockType> = {
  id: string;
  type: T;
  data: ISitePageBlockDataMap[T];
  /** The server only sends the blocks the visitor may see. */
  access?: IBlockAccess;
  /** Jump target `/site/<slug>#<anchor>` – unique per page. */
  anchor?: string;
  /** Missing = default of the block type. */
  width?: SitePageBlockWidth;
  background?: SitePageBlockBackground;
};

export type SitePageBlock = { [T in SitePageBlockType]: SitePageBlockOf<T> }[SitePageBlockType];

/** Block registered by an app (`Core.blocks`), type `<app>:<name>`. */
export interface IAppBlock {
  id: string;
  type: `${string}:${string}`;
  data: PageBlockData;
  access?: IBlockAccess;
  anchor?: string;
  /** Missing = default of the block type. */
  width?: SitePageBlockWidth;
  background?: SitePageBlockBackground;
}

/** Same rule as the backend: lower case letter first, then letters, digits, dashes. */
export const SITE_PAGE_BLOCK_ANCHOR = /^[a-z][a-z0-9-]{0,39}$/;

/** Any block of a page: built-in or from an app. */
export type PageBlock = SitePageBlock | IAppBlock;

export const isAppBlock = (block: PageBlock): block is IAppBlock => block.type.includes(':');

/** Order of the block picker. */
export const SITE_PAGE_BLOCK_TYPES: SitePageBlockType[] = [
  'hero',
  'toc',
  'text',
  'image',
  'carousel',
  'compare',
  'chart',
  'map',
  'split',
  'columns',
  'cards',
  'pricing',
  'stats',
  'steps',
  'timeline',
  'cta',
  'notice',
  'faq',
  'tabs',
  'table',
  'contact',
  'downloads',
  'quote',
  'video',
  'countdown',
  'event',
  'divider',
  'code',
];
