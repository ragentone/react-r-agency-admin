import type { ISitePageBlockDataMap, SitePageBlockType } from './block.types';
import type { ICardItem, IFaqItem, IStatItem, IStepItem, ITabItem } from './content.types';
import type {
  IColumnItem,
  IDownloadItem,
  IPlanItem,
  ITableColumn,
  ITableRow,
  ITimelineItem,
} from './layout.types';
import type { ICarouselItem, IEditableImageData } from './media.types';

export const emptyStat = (): IStatItem => ({ value: '', label: '' });
export const emptyStep = (): IStepItem => ({ title: '', text: '' });
export const emptyTab = (): ITabItem => ({ label: '', html: '' });
export const emptyTableRow = (): ITableRow => ({ c1: '', c2: '', c3: '', c4: '', c5: '', c6: '' });
export const emptySlide = (): ICarouselItem => ({ imageUrl: '', alt: '', caption: '' });
export const emptyPlan = (): IPlanItem => ({
  name: '',
  showPrice: true,
  price: 0,
  currency: 'EUR',
  from: false,
  period: '',
  description: '',
  features: '',
  highlight: false,
  badge: '',
  buttonLabel: '',
  buttonUrl: '',
});
export const emptyMilestone = (): ITimelineItem => ({
  date: '',
  title: '',
  text: '',
  imageUrl: '',
  alt: '',
});
export const emptyColumn = (): IColumnItem => ({ html: '' });
export const emptyDownload = (): IDownloadItem => ({ label: '', url: '', size: '', note: '' });
export const emptyTableColumn = (): ITableColumn => ({ label: '', align: 'left' });

/** Countdown default: in 7 days, 18:00 local time. */
const inOneWeek = () => {
  const date = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  date.setHours(18, 0, 0, 0);
  return date.toISOString();
};

export const emptyFaqItem = (): IFaqItem => ({ question: '', answer: '' });
export const emptyCard = (): ICardItem => ({
  imageUrl: '',
  alt: '',
  title: '',
  text: '',
  linkLabel: '',
  linkUrl: '',
});

const emptyImage = (): IEditableImageData => ({
  imageUrl: '',
  imageOriginal: '',
  imageEdit: null,
  focusX: 50,
  focusY: 50,
});

export const DEFAULTS: { [T in SitePageBlockType]: () => ISitePageBlockDataMap[T] } = {
  hero: () => ({
    title: '',
    text: '',
    imageUrl: '',
    imageOriginal: '',
    imageEdit: null,
    buttonLabel: '',
    buttonUrl: '',
    tone: 'dark',
    align: 'left',
    valign: 'bottom',
    size: 'md',
    rounded: true,
    overlay: 35,
    focusX: 50,
    focusY: 50,
  }),
  text: () => ({ html: '' }),
  image: () => ({ ...emptyImage(), alt: '', caption: '', ratio: 'auto', wide: false }),
  split: () => ({
    ...emptyImage(),
    alt: '',
    imageSide: 'left',
    ratio: '4/3',
    title: '',
    text: '',
    buttonLabel: '',
    buttonUrl: '',
  }),
  cards: () => ({ title: '', columns: '2', items: [emptyCard(), emptyCard()] }),
  notice: () => ({ tone: 'info', title: '', text: '' }),
  cta: () => ({
    title: '',
    text: '',
    primaryLabel: '',
    primaryUrl: '',
    secondaryLabel: '',
    secondaryUrl: '',
    variant: 'brand',
  }),
  faq: () => ({ title: '', items: [emptyFaqItem()] }),
  quote: () => ({ text: '', author: '', role: '' }),
  video: () => ({ url: '', caption: '', posterUrl: '', ratio: '16/9' }),
  carousel: () => ({
    title: '',
    ratio: '16/9',
    perView: '1',
    fit: 'cover',
    caption: 'below',
    arrows: true,
    dots: true,
    loop: false,
    autoplay: false,
    interval: 5,
    rounded: true,
    wide: false,
    items: [emptySlide(), emptySlide()],
  }),
  chart: () => ({
    title: '',
    kind: 'bar',
    unit: '',
    showValues: true,
    caption: '',
    items: [
      { label: '', value: 10 },
      { label: '', value: 20 },
      { label: '', value: 15 },
    ],
  }),
  map: () => ({ title: '', address: '', lat: 0, lon: 0, zoom: 14, ratio: '16/9', caption: '' }),
  compare: () => ({
    title: '',
    beforeUrl: '',
    afterUrl: '',
    beforeLabel: '',
    afterLabel: '',
    alt: '',
    caption: '',
    ratio: '16/9',
    start: 50,
  }),
  event: () => ({
    title: '',
    start: inOneWeek(),
    end: '',
    allDay: false,
    location: '',
    text: '',
    buttonLabel: '',
    buttonUrl: '',
  }),
  pricing: () => ({ title: '', items: [emptyPlan(), emptyPlan()] }),
  timeline: () => ({ title: '', items: [emptyMilestone(), emptyMilestone()] }),
  divider: () => ({ variant: 'line', size: 'md' }),
  code: () => ({ title: '', language: 'plain', code: '' }),
  contact: () => ({ title: '', phone: '', email: '', address: '', hours: '' }),
  downloads: () => ({ title: '', items: [emptyDownload()] }),
  toc: () => ({ title: '', numbered: false }),
  columns: () => ({ title: '', divider: false, items: [emptyColumn(), emptyColumn()] }),
  stats: () => ({ title: '', items: [emptyStat(), emptyStat(), emptyStat()] }),
  steps: () => ({ title: '', items: [emptyStep(), emptyStep(), emptyStep()] }),
  tabs: () => ({ title: '', items: [emptyTab(), emptyTab()] }),
  countdown: () => ({
    title: '',
    target: inOneWeek(),
    doneText: '',
    buttonLabel: '',
    buttonUrl: '',
  }),
  table: () => ({
    title: '',
    caption: '',
    variant: 'striped',
    mobile: 'scroll',
    firstColumn: false,
    columns: [emptyTableColumn(), emptyTableColumn(), emptyTableColumn()],
    rows: [emptyTableRow(), emptyTableRow(), emptyTableRow()],
  }),
};
