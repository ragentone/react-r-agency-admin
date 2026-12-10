import { PageBlockManager } from '@core/blocks/manager.ts';
import type { IPageBlockDefinition } from '@core/blocks/types.ts';
import { nanoid } from 'nanoid';

import type {
  IAppBlock,
  PageBlock,
  SitePageBlock,
  SitePageBlockOf,
  SitePageBlockType,
} from './block.types';
import { isAppBlock } from './block.types';
import type { ICardsBlockData } from './content.types';
import { DEFAULTS, emptyCard, emptyMilestone, emptyPlan, emptySlide } from './defaults';
import type { IChartBlockData, IPricingBlockData, ITimelineBlockData } from './layout.types';
import { emptyChartPoint } from './layout.types';
import type { ICarouselBlockData } from './media.types';

export const newBlockId = () => nanoid(12);

export const createBlock = <T extends SitePageBlockType>(type: T): SitePageBlockOf<T> => ({
  id: newBlockId(),
  type,
  data: DEFAULTS[type](),
});

export const createAppBlock = (definition: IPageBlockDefinition): IAppBlock => ({
  id: newBlockId(),
  type: definition.type as IAppBlock['type'],
  data: definition.defaults(),
});

/** Fills missing fields (older / partial data) with the defaults of the type. */
export const normalizeBlock = (block: PageBlock): PageBlock => {
  if (isAppBlock(block)) {
    const defaults = PageBlockManager.get(block.type)?.defaults() ?? {};
    return { ...block, data: { ...defaults, ...block.data } };
  }
  if (!(block.type in DEFAULTS)) return block;
  const data = { ...DEFAULTS[block.type](), ...(block.data as object) } as SitePageBlock['data'];
  // Cards: older items may lack newer fields (e.g. `alt`).
  if (block.type === 'cards') {
    const cards = data as ICardsBlockData;
    cards.items = (Array.isArray(cards.items) ? cards.items : []).map(item => ({
      ...emptyCard(),
      ...item,
    }));
  }
  if (block.type === 'pricing' || block.type === 'timeline') {
    const list = data as IPricingBlockData | ITimelineBlockData;
    const empty = block.type === 'pricing' ? emptyPlan : emptyMilestone;
    list.items = (Array.isArray(list.items) ? list.items : []).map(item => ({
      ...empty(),
      ...item,
    })) as typeof list.items;
  }
  if (block.type === 'chart') {
    const chart = data as IChartBlockData;
    chart.items = (Array.isArray(chart.items) ? chart.items : []).map(item => ({
      ...emptyChartPoint(),
      ...item,
    }));
  }
  if (block.type === 'carousel') {
    const carousel = data as ICarouselBlockData;
    carousel.items = (Array.isArray(carousel.items) ? carousel.items : []).map(item => ({
      ...emptySlide(),
      ...item,
    }));
  }
  return { ...block, data } as SitePageBlock;
};

/** Deep copy with a new id – without the anchor (must stay unique). */
export const duplicateBlock = (block: PageBlock): PageBlock => {
  const copy = { ...structuredClone(block), id: newBlockId() };
  delete copy.anchor;
  return copy;
};

/** Pages from before the blocks: the HTML content becomes one text block. */
export const blocksFromPage = (page: { blocks?: PageBlock[]; content?: string }): PageBlock[] => {
  if (page.blocks?.length) return page.blocks.map(normalizeBlock);
  if (page.content) return [{ ...createBlock('text'), data: { html: page.content } }];
  return [];
};
