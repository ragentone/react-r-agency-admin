/**
 * Building blocks of a dynamic page – same schema as the backend
 * (runtime apps/site-page/types/blocks.ts), which validates + cleans every field.
 * Text fields are plain text (rendered as text), only `text.html` is editor HTML.
 */
/** Banner – background image (or plain dark / light area), heading, text, button. */
export interface IHeroBlockData {
  title: string;
  text: string;
  /** Shown image (`upload/site-page/…` or external url) – the edited result if edited. */
  imageUrl: string;
  /** Non-destructive editing: the untouched upload ('' = not edited). */
  imageOriginal: string;
  /** Image editor state (`ImageEditorState`) to edit the original again – null = not edited. */
  imageEdit: Record<string, unknown> | null;
  buttonLabel: string;
  buttonUrl: string;
  /** Colours without image (with image the text is always light). */
  tone: 'dark' | 'light';
  align: 'left' | 'center';
  valign: 'bottom' | 'center' | 'top';
  size: 'md' | 'sm' | 'lg';
  /** Rounded card with spacing to the page edges instead of edge to edge. */
  rounded: boolean;
  /** Darkening over the image in percent (0–80) – readable text on bright photos. */
  overlay: number;
  /** Focus point of the image in percent (0–100). */
  focusX: number;
  focusY: number;
}

export interface ITextBlockData {
  html: string;
}

export interface ICardItem {
  imageUrl: string;
  alt: string;
  title: string;
  text: string;
  /** Text of the link line – the whole card is the link when `linkUrl` is set. */
  linkLabel: string;
  linkUrl: string;
}

export interface ICardsBlockData {
  title: string;
  /** From tablet width – phones always show one card per row. */
  columns: '2' | '3' | '1';
  items: ICardItem[];
}

export interface INoticeBlockData {
  tone: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  text: string;
}

export interface ICtaBlockData {
  title: string;
  text: string;
  primaryLabel: string;
  primaryUrl: string;
  secondaryLabel: string;
  secondaryUrl: string;
  variant: 'brand' | 'muted';
}

export interface IFaqItem {
  question: string;
  answer: string;
}

export interface IFaqBlockData {
  title: string;
  items: IFaqItem[];
}

export interface IQuoteBlockData {
  text: string;
  author: string;
  role: string;
}

export interface IStatItem {
  value: string;
  label: string;
}

export interface IStatsBlockData {
  title: string;
  items: IStatItem[];
}

export interface IStepItem {
  title: string;
  text: string;
}

export interface IStepsBlockData {
  title: string;
  items: IStepItem[];
}

export interface ITabItem {
  label: string;
  html: string;
}

export interface ITabsBlockData {
  title: string;
  items: ITabItem[];
}

export interface ICountdownBlockData {
  title: string;
  /** ISO date with time zone (`toISOString()`). */
  target: string;
  /** Shown once the date has passed. */
  doneText: string;
  buttonLabel: string;
  buttonUrl: string;
}
