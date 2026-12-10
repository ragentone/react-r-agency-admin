import { cn } from '@ui/lib/utils';
import React from 'react';

import { type IImageBlockData, type ISplitBlockData } from '../types';
import { pageImageSrcSet, RATIO_CLASS } from '../utils/image.utils';
import { BlockLink } from './BlockLink';
import { FocusImage } from './FocusImage';
import { COLUMN_SIZES, HALF_SIZES } from './image.sizes';

const BUTTON =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-body font-bold text-background transition-opacity hover:opacity-85';

/* ---------------------------------------------------------------- image */

export const ImageBlock: React.FC<{ data: IImageBlockData; first?: boolean }> = ({
  data,
  first = false,
}) => {
  if (!data.imageUrl) return null;
  const loading = first ? 'eager' : 'lazy';
  const ratio = data.ratio !== 'auto' ? RATIO_CLASS[data.ratio] : undefined;
  // Wide: edge to edge on phones (the column has 16 px padding there).
  const frame = cn(
    'overflow-hidden bg-muted',
    data.wide ? '-mx-4 rounded-none sm:mx-0 sm:rounded-2xl' : 'rounded-2xl'
  );
  const srcSet = pageImageSrcSet(data.imageUrl);
  return (
    <figure className="m-0">
      {ratio ? (
        <div className={cn(frame, ratio)}>
          <FocusImage
            src={data.imageUrl}
            alt={data.alt}
            focusX={data.focusX}
            focusY={data.focusY}
            loading={loading}
            sizes={COLUMN_SIZES}
            className="size-full"
          />
        </div>
      ) : (
        <div className={frame}>
          <img
            src={data.imageUrl}
            srcSet={srcSet}
            sizes={srcSet ? COLUMN_SIZES : undefined}
            alt={data.alt}
            loading={loading}
            decoding="async"
            fetchPriority={first ? 'high' : undefined}
            className="block h-auto w-full"
          />
        </div>
      )}
      {data.caption && (
        <figcaption className="mt-2 text-caption whitespace-pre-line text-muted-foreground">
          {data.caption}
        </figcaption>
      )}
    </figure>
  );
};

/* ---------------------------------------------------------------- split */

export const SplitBlock: React.FC<{ data: ISplitBlockData; first?: boolean }> = ({
  data,
  first = false,
}) => {
  const hasText = Boolean(data.title || data.text || (data.buttonLabel && data.buttonUrl));
  if (!data.imageUrl && !hasText) return null;
  const image = data.imageUrl ? (
    <div
      className={cn(
        'overflow-hidden rounded-2xl bg-muted',
        RATIO_CLASS[data.ratio] ?? RATIO_CLASS['4/3'],
        // Phones: image always first; from tablet on the chosen side.
        data.imageSide === 'right' && 'sm:order-last'
      )}
    >
      <FocusImage
        src={data.imageUrl}
        alt={data.alt}
        focusX={data.focusX}
        focusY={data.focusY}
        loading={first ? 'eager' : 'lazy'}
        sizes={HALF_SIZES}
        className="size-full"
      />
    </div>
  ) : null;
  return (
    <section
      className={cn('grid gap-5 sm:items-center sm:gap-8', image && hasText && 'sm:grid-cols-2')}
    >
      {image}
      {hasText && (
        <div className="min-w-0">
          {data.title && <h2 className="text-2xl font-bold tracking-tight">{data.title}</h2>}
          {data.text && (
            <p
              className={cn(
                'text-base whitespace-pre-line text-muted-foreground',
                data.title && 'mt-2'
              )}
            >
              {data.text}
            </p>
          )}
          {data.buttonLabel && data.buttonUrl && (
            <BlockLink href={data.buttonUrl} className={cn(BUTTON, 'mt-5')}>
              {data.buttonLabel}
            </BlockLink>
          )}
        </div>
      )}
    </section>
  );
};

/* ---------------------------------------------------------------- cards */

export { CardsBlock } from './CardsBlock';
