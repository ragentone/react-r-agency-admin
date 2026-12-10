import React from 'react';

import { isAppBlock, type PageBlock, type SitePageBlock } from '../types';
import { AppBlockEditor } from './AppBlockEditor';
import { TextEditor } from './BlockEditors.shared';
import { CarouselBlockEditor } from './CarouselBlockEditor';
import { ChartBlockEditor } from './ChartBlockEditor';
import { CodeBlockEditor } from './CodeBlockEditor';
import { ColumnsEditor } from './ColumnsBlockEditor';
import { CompareBlockEditor } from './CompareBlockEditor';
import { ContactEditor, DownloadsEditor } from './ContactBlockEditors';
import { EventBlockEditor } from './EventBlockEditor';
import { DividerEditor, FaqEditor, QuoteEditor } from './FaqQuoteDividerEditors';
import { HeroEditor } from './HeroBlockEditor';
import { CountdownEditor, StatsEditor, StepsEditor, TabsEditor } from './LayoutBlockEditors';
import { MapBlockEditor } from './MapBlockEditor';
import { CardsBlockEditor, ImageBlockEditor, SplitBlockEditor } from './MediaBlockEditors';
import { CtaEditor, NoticeEditor } from './NoticeCtaEditors';
import { PricingBlockEditor } from './PricingBlockEditor';
import { TableEditor } from './TableBlockEditor';
import { TimelineBlockEditor } from './TimelineBlockEditor';
import { TocEditor } from './TocBlockEditor';
import { VideoBlockEditor } from './VideoBlockEditor';

/** Props every block editor gets: its data, a change handler that keeps id / type, `disabled`. */
const bind = <B extends SitePageBlock>(
  block: B,
  onChange: (block: PageBlock) => void,
  disabled?: boolean
) => ({
  data: block.data as B['data'],
  onChange: (data: B['data']) => onChange({ ...block, data } as B),
  disabled,
});

/** Form of one block (fields depend on its type). */
export const BlockEditor: React.FC<{
  block: PageBlock;
  onChange: (block: PageBlock) => void;
  disabled?: boolean;
}> = ({ block, onChange, disabled }) => {
  if (isAppBlock(block)) {
    return <AppBlockEditor block={block} onChange={onChange} disabled={disabled} />;
  }
  switch (block.type) {
    case 'hero':
      return <HeroEditor {...bind(block, onChange, disabled)} />;
    case 'text':
      return <TextEditor {...bind(block, onChange, disabled)} />;
    case 'image':
      return <ImageBlockEditor {...bind(block, onChange, disabled)} />;
    case 'split':
      return <SplitBlockEditor {...bind(block, onChange, disabled)} />;
    case 'cards':
      return <CardsBlockEditor {...bind(block, onChange, disabled)} />;
    case 'notice':
      return <NoticeEditor {...bind(block, onChange, disabled)} />;
    case 'cta':
      return <CtaEditor {...bind(block, onChange, disabled)} />;
    case 'faq':
      return <FaqEditor {...bind(block, onChange, disabled)} />;
    case 'quote':
      return <QuoteEditor {...bind(block, onChange, disabled)} />;
    case 'video':
      return <VideoBlockEditor {...bind(block, onChange, disabled)} />;
    case 'carousel':
      return <CarouselBlockEditor {...bind(block, onChange, disabled)} />;
    case 'code':
      return <CodeBlockEditor {...bind(block, onChange, disabled)} />;
    case 'divider':
      return <DividerEditor {...bind(block, onChange, disabled)} />;
    case 'stats':
      return <StatsEditor {...bind(block, onChange, disabled)} />;
    case 'steps':
      return <StepsEditor {...bind(block, onChange, disabled)} />;
    case 'tabs':
      return <TabsEditor {...bind(block, onChange, disabled)} />;
    case 'table':
      return <TableEditor {...bind(block, onChange, disabled)} />;
    case 'pricing':
      return <PricingBlockEditor {...bind(block, onChange, disabled)} />;
    case 'timeline':
      return <TimelineBlockEditor {...bind(block, onChange, disabled)} />;
    case 'chart':
      return <ChartBlockEditor {...bind(block, onChange, disabled)} />;
    case 'map':
      return <MapBlockEditor {...bind(block, onChange, disabled)} />;
    case 'compare':
      return <CompareBlockEditor {...bind(block, onChange, disabled)} />;
    case 'event':
      return <EventBlockEditor {...bind(block, onChange, disabled)} />;
    case 'countdown':
      return <CountdownEditor {...bind(block, onChange, disabled)} />;
    case 'contact':
      return <ContactEditor {...bind(block, onChange, disabled)} />;
    case 'downloads':
      return <DownloadsEditor {...bind(block, onChange, disabled)} />;
    case 'columns':
      return <ColumnsEditor {...bind(block, onChange, disabled)} />;
    case 'toc':
      return <TocEditor {...bind(block, onChange, disabled)} />;
    default:
      return null;
  }
};
