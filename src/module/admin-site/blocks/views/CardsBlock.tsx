import { cn } from '@ui/lib/utils';
import { ArrowRight } from 'lucide-react';
import React from 'react';

import { type ICardItem, type ICardsBlockData, isSafeUrl } from '../types';
import { pageImageSrcSet } from '../utils/image.utils';
import { BlockLink } from './BlockLink';
import { COLUMN_SIZES, HALF_SIZES, THIRD_SIZES } from './image.sizes';

const CARD_GRID: Record<ICardsBlockData['columns'], string> = {
  '1': '',
  '2': 'sm:grid-cols-2',
  '3': 'sm:grid-cols-3',
};

const CARD_SIZES: Record<ICardsBlockData['columns'], string> = {
  '1': COLUMN_SIZES,
  '2': HALF_SIZES,
  '3': THIRD_SIZES,
};

const Card: React.FC<{ item: ICardItem; sizes: string }> = ({ item, sizes }) => {
  const link = Boolean(item.linkUrl && isSafeUrl(item.linkUrl));
  const srcSet = item.imageUrl ? pageImageSrcSet(item.imageUrl) : undefined;
  const content = (
    <>
      {item.imageUrl && (
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={item.imageUrl}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        {item.title && <h3 className="font-bold text-foreground">{item.title}</h3>}
        {item.text && (
          <p
            className={cn(
              'text-body whitespace-pre-line text-muted-foreground',
              item.title && 'mt-1'
            )}
          >
            {item.text}
          </p>
        )}
        {link && (
          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-body font-bold text-foreground">
            {item.linkLabel || item.title}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        )}
      </div>
    </>
  );
  const className =
    'group flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card';
  // Whole card is the link: big touch target on phones.
  return link ? (
    <BlockLink
      href={item.linkUrl}
      className={cn(
        className,
        'transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:bg-foreground/[0.03]'
      )}
    >
      {content}
    </BlockLink>
  ) : (
    <div className={className}>{content}</div>
  );
};

export const CardsBlock: React.FC<{ data: ICardsBlockData }> = ({ data }) => {
  const items = data.items.filter(item => item.title || item.text || item.imageUrl);
  if (!items.length) return null;
  const columns = data.columns in CARD_GRID ? data.columns : '2';
  return (
    <section>
      {data.title && <h2 className="mb-4 text-title font-bold">{data.title}</h2>}
      <ul className={cn('grid grid-cols-1 gap-3', CARD_GRID[columns])}>
        {items.map((item, index) => (
          <li key={index} className="min-w-0">
            <Card item={item} sizes={CARD_SIZES[columns]} />
          </li>
        ))}
      </ul>
    </section>
  );
};
