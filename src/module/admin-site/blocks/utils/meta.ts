import { PageBlockManager } from '@core/blocks/manager.ts';
import {
  ArrowLeftRight,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  CircleDollarSign,
  Code2,
  Columns2,
  Columns3,
  Contact,
  FileDown,
  Footprints,
  GalleryHorizontal,
  Gauge,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  LayoutTemplate,
  ListCollapse,
  ListTree,
  Map as MapIcon,
  Megaphone,
  Milestone,
  PanelsTopLeft,
  Puzzle,
  Quote,
  SeparatorHorizontal,
  Table2,
  Type,
  Youtube,
} from 'lucide-react';

import { isAppBlock, type PageBlock, type SitePageBlockType } from '../types';

export const BLOCK_ICONS: Record<SitePageBlockType, typeof Type> = {
  hero: LayoutTemplate,
  text: Type,
  image: ImageIcon,
  split: Columns2,
  cards: LayoutGrid,
  cta: Megaphone,
  notice: Info,
  faq: ListCollapse,
  quote: Quote,
  video: Youtube,
  carousel: GalleryHorizontal,
  compare: ArrowLeftRight,
  chart: ChartColumn,
  map: MapIcon,
  pricing: CircleDollarSign,
  timeline: Milestone,
  event: CalendarDays,
  divider: SeparatorHorizontal,
  stats: Gauge,
  steps: Footprints,
  tabs: PanelsTopLeft,
  countdown: CalendarClock,
  table: Table2,
  code: Code2,
  contact: Contact,
  downloads: FileDown,
  columns: Columns3,
  toc: ListTree,
};

/** Icon of a block – app blocks from their registration (puzzle = app not loaded). */
export const blockIcon = (block: PageBlock) =>
  isAppBlock(block) ? (PageBlockManager.get(block.type)?.icon ?? Puzzle) : BLOCK_ICONS[block.type];

/** Label (translation key) of a block. */
export const blockLabel = (block: PageBlock) =>
  isAppBlock(block)
    ? (PageBlockManager.get(block.type)?.label ?? block.type)
    : `admin-site:blocks.type.${block.type}.label`;

export { blockSummary } from './block.summary';
