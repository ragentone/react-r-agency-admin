import { usePageBlockRegistry } from '@core/blocks/use.page.blocks.ts';
import { cn } from '@ui/lib/utils';
import React, { Suspense, useMemo } from 'react';

import { SitePageHtml } from '../../components/SitePageHtml';
import { type IAppBlock, type IDividerBlockData, isAppBlock, type PageBlock } from '../types';
import { blockBandClass, blockWidthClass, isInsetBlock, SITE_PAGE_INSET } from '../utils/layout';
import { PageBlocksContext } from './blocks.context';
import { CarouselBlock } from './CarouselBlock';
import { ChartBlock } from './ChartBlock';
import { CodeSnippetBlock } from './CodeBlockView';
import { ColumnsBlock } from './ColumnsBlock';
import { CompareBlock } from './CompareBlock';
import { ContactBlock, DownloadsBlock } from './ContactBlocks';
import { CountdownBlock } from './CountdownBlock';
import { EventBlock } from './EventBlock';
import { HeroBlock } from './HeroBlock';
import { MapBlock } from './MapBlock';
import { CardsBlock, ImageBlock, SplitBlock } from './MediaBlocks';
import { PricingBlock } from './PricingBlock';
import { StatsBlock, StepsBlock, TabsBlock } from './StepBlocks';
import { TableBlock } from './TableBlock';
import { CtaBlock, FaqBlock, NoticeBlock, QuoteBlock } from './TextBlocks';
import { TimelineBlock } from './TimelineBlock';
import { TocBlock } from './TocBlock';
import { VideoBlock } from './VideoBlock';

export { BlockLink } from './BlockLink';

/* ---------------------------------------------------------------- divider */

const DividerBlock: React.FC<{ data: IDividerBlockData }> = ({ data }) => {
  const space = { sm: 'py-2', md: 'py-5', lg: 'py-10' }[data.size];
  return (
    <div className={space} aria-hidden={data.variant === 'space'}>
      {data.variant === 'line' && <hr className="border-border/50" />}
    </div>
  );
};

/* ---------------------------------------------------------------- app blocks */

/** Block of an app (`Core.blocks`) – nothing when the app isn't loaded. */
const AppBlockView: React.FC<{ block: IAppBlock; first: boolean }> = ({ block, first }) => {
  const registry = usePageBlockRegistry();
  const definition = registry.get(block.type);
  if (!definition) return null;
  const Render = definition.render;
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-foreground/[0.05]" />}>
      <Render data={block.data} id={block.id} first={first} />
    </Suspense>
  );
};

/* ---------------------------------------------------------------- list */

export const SitePageBlockView: React.FC<{ block: PageBlock; first?: boolean }> = ({
  block,
  first = false,
}) => {
  if (isAppBlock(block)) return <AppBlockView block={block} first={first} />;
  switch (block.type) {
    case 'hero':
      return <HeroBlock data={block.data} first={first} />;
    case 'text':
      return <SitePageHtml html={block.data.html} />;
    case 'image':
      return <ImageBlock data={block.data} first={first} />;
    case 'carousel':
      return <CarouselBlock data={block.data} first={first} />;
    case 'pricing':
      return <PricingBlock data={block.data} />;
    case 'timeline':
      return <TimelineBlock data={block.data} />;
    case 'compare':
      return <CompareBlock data={block.data} />;
    case 'chart':
      return <ChartBlock data={block.data} />;
    case 'map':
      return <MapBlock data={block.data} />;
    case 'event':
      return <EventBlock data={block.data} />;
    case 'split':
      return <SplitBlock data={block.data} first={first} />;
    case 'cards':
      return <CardsBlock data={block.data} />;
    case 'notice':
      return <NoticeBlock data={block.data} />;
    case 'cta':
      return <CtaBlock data={block.data} />;
    case 'faq':
      return <FaqBlock data={block.data} />;
    case 'quote':
      return <QuoteBlock data={block.data} />;
    case 'video':
      return <VideoBlock data={block.data} />;
    case 'divider':
      return <DividerBlock data={block.data} />;
    case 'stats':
      return <StatsBlock data={block.data} />;
    case 'steps':
      return <StepsBlock data={block.data} />;
    case 'tabs':
      return <TabsBlock data={block.data} />;
    case 'countdown':
      return <CountdownBlock data={block.data} />;
    case 'table':
      return <TableBlock data={block.data} />;
    case 'code':
      return <CodeSnippetBlock data={block.data} />;
    case 'contact':
      return <ContactBlock data={block.data} />;
    case 'downloads':
      return <DownloadsBlock data={block.data} />;
    case 'toc':
      return <TocBlock data={block.data} headingClass="text-title font-bold" />;
    case 'columns':
      return <ColumnsBlock data={block.data} headingClass="mb-4 text-title font-bold" />;
    default:
      return null;
  }
};

/** All blocks of a page, mobile first: reading column, banners edge to edge. */
export const SitePageBlocks: React.FC<{ blocks: PageBlock[]; className?: string }> = ({
  blocks,
  className,
}) => {
  // Re-render when an app registers its block later (lazy app chunks).
  usePageBlockRegistry();
  const context = useMemo(() => ({ blocks, slug: '' }), [blocks]);
  return (
    <PageBlocksContext.Provider value={context}>
      <div data-slot="site-page-blocks" className={cn('flex flex-col gap-8', className)}>
        {blocks.map((block, index) => (
          <div key={block.id} className={blockBandClass(block) || undefined}>
            <div
              data-block={block.type}
              className={cn(
                'min-w-0',
                blockWidthClass(block),
                isInsetBlock(block) && SITE_PAGE_INSET,
                isInsetBlock(block) && index === 0 && 'pt-3 sm:pt-6'
              )}
            >
              <SitePageBlockView block={block} first={index === 0} />
            </div>
          </div>
        ))}
      </div>
    </PageBlocksContext.Provider>
  );
};
