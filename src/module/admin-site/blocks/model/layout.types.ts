import type { CarouselRatio } from './media.types';

export interface ITableColumn {
  label: string;
  align: 'left' | 'center' | 'right';
}

/** Cells of a row: `c1` … `c6` (only the first `columns.length` are shown). */
export type ITableRow = Record<`c${1 | 2 | 3 | 4 | 5 | 6}`, string>;

export interface ITableBlockData {
  title: string;
  caption: string;
  variant: 'striped' | 'lines' | 'grid';
  /** Phones: swipe sideways or one card per row. */
  mobile: 'scroll' | 'stack';
  /** First column as row heading. */
  firstColumn: boolean;
  columns: ITableColumn[];
  rows: ITableRow[];
}

/** Code snippet: plain text, copy button. */
export interface ICodeBlockData {
  title: string;
  language: string;
  code: string;
}

export interface IDividerBlockData {
  variant: 'line' | 'space';
  size: 'md' | 'sm' | 'lg';
}

/** Contact details: phone and mail tappable, address opens a map. */
export interface IContactBlockData {
  title: string;
  phone: string;
  email: string;
  /** Multi-line postal address. */
  address: string;
  /** Free text, e.g. "Mo–Fr 9–18 Uhr". */
  hours: string;
}

export interface IDownloadItem {
  label: string;
  /** Own upload or external link. */
  url: string;
  /** Free text, e.g. "1,2 MB" (the file type comes from the url). */
  size: string;
  note: string;
}

export interface IDownloadsBlockData {
  title: string;
  items: IDownloadItem[];
}

export interface IColumnItem {
  html: string;
}

/** 2–3 text columns side by side (stacked on phones). */
export interface IColumnsBlockData {
  title: string;
  /** Thin line between the columns. */
  divider: boolean;
  items: IColumnItem[];
}

/** Table of contents: links to every block with an anchor. */
export interface ITocBlockData {
  title: string;
  numbered: boolean;
}

export const PLAN_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF'] as const;
export type PlanCurrency = (typeof PLAN_CURRENCIES)[number];

export interface IPlanItem {
  name: string;
  /** Off = no price shown (e.g. "on request"). */
  showPrice: boolean;
  /** Amount in `currency` – 0 reads "Free". */
  price: number;
  currency: PlanCurrency;
  /** Adds "from" before the price. */
  from: boolean;
  /** "/ Monat" – '' = none. */
  period: string;
  description: string;
  /** One point per line. */
  features: string;
  /** Recommended plan – emphasised, with `badge`. */
  highlight: boolean;
  badge: string;
  buttonLabel: string;
  buttonUrl: string;
}

export interface IPricingBlockData {
  title: string;
  items: IPlanItem[];
}

export interface ITimelineItem {
  /** Free text ("2024", "März 2025", "Q3"). */
  date: string;
  title: string;
  text: string;
  imageUrl: string;
  alt: string;
}

export interface ITimelineBlockData {
  title: string;
  items: ITimelineItem[];
}

export const CHART_KINDS = ['bar', 'line', 'pie'] as const;
export type ChartKind = (typeof CHART_KINDS)[number];
export const SITE_PAGE_CHART_MAX = 12;

export interface IChartPoint {
  label: string;
  value: number;
}

export interface IChartBlockData {
  title: string;
  kind: ChartKind;
  /** Appended to the values, e.g. "%" or "€". */
  unit: string;
  showValues: boolean;
  caption: string;
  items: IChartPoint[];
}

export const MAP_RATIOS = ['16/9', '4/3', '1/1'] as const;
export type MapRatio = (typeof MAP_RATIOS)[number];

export interface IMapBlockData {
  title: string;
  address: string;
  /** 0 / 0 = no position chosen yet. */
  lat: number;
  lon: number;
  zoom: number;
  ratio: MapRatio;
  caption: string;
}

export const emptyChartPoint = (): IChartPoint => ({ label: '', value: 0 });
export const hasMapPosition = (data: Pick<IMapBlockData, 'lat' | 'lon'>) =>
  data.lat !== 0 || data.lon !== 0;

export interface ICompareBlockData {
  title: string;
  beforeUrl: string;
  afterUrl: string;
  /** '' = default text ("Before" / "After"). */
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  caption: string;
  ratio: CarouselRatio;
  /** Start position of the divider in percent. */
  start: number;
}

export interface IEventBlockData {
  title: string;
  /** ISO date with time zone. */
  start: string;
  /** ISO date, '' = no end. */
  end: string;
  allDay: boolean;
  location: string;
  text: string;
  buttonLabel: string;
  buttonUrl: string;
}
