import { cn } from '@ui/lib/utils';
import { AlertTriangle, CheckCircle2, ChevronDown, Info, OctagonAlert, Quote } from 'lucide-react';
import React from 'react';

import {
  type ICtaBlockData,
  type IFaqBlockData,
  type INoticeBlockData,
  type IQuoteBlockData,
} from '../types';
import { BlockLink } from './BlockLink';

export const BUTTON =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-body font-bold transition-opacity hover:opacity-85';

/* ---------------------------------------------------------------- notice */

const NOTICE = {
  info: {
    icon: Info,
    className: 'border-info/30 bg-info/10 [&_svg]:text-info-foreground',
  },
  success: {
    icon: CheckCircle2,
    className: 'border-success/30 bg-success/10 [&_svg]:text-success-foreground',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-warning/30 bg-warning/10 [&_svg]:text-warning-foreground',
  },
  danger: {
    icon: OctagonAlert,
    className: 'border-destructive/40 bg-destructive/10 [&_svg]:text-destructive',
  },
};

export const NoticeBlock: React.FC<{ data: INoticeBlockData }> = ({ data }) => {
  const { icon: Icon, className } = NOTICE[data.tone] ?? NOTICE.info;
  if (!data.title && !data.text) return null;
  return (
    <aside role="note" className={cn('flex gap-3 rounded-2xl border p-4', className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        {data.title && <p className="font-bold text-foreground">{data.title}</p>}
        {data.text && (
          <p
            className={cn(
              'text-body whitespace-pre-line text-foreground/85',
              data.title && 'mt-0.5'
            )}
          >
            {data.text}
          </p>
        )}
      </div>
    </aside>
  );
};

/* ---------------------------------------------------------------- cta */

export const CtaBlock: React.FC<{ data: ICtaBlockData }> = ({ data }) => {
  const brand = data.variant === 'brand';
  return (
    <section
      className={cn(
        'flex flex-col items-start gap-3 rounded-3xl p-6 sm:p-8',
        brand ? 'bg-primary text-primary-foreground' : 'bg-foreground/[0.05] text-foreground'
      )}
    >
      {data.title && <h2 className="text-2xl font-bold tracking-tight">{data.title}</h2>}
      {data.text && <p className="text-base whitespace-pre-line opacity-85">{data.text}</p>}
      {((data.primaryLabel && data.primaryUrl) || (data.secondaryLabel && data.secondaryUrl)) && (
        <div className="flex w-full flex-col gap-2 pt-2 min-[420px]:w-auto min-[420px]:flex-row">
          {data.primaryLabel && data.primaryUrl && (
            <BlockLink
              href={data.primaryUrl}
              className={cn(
                BUTTON,
                brand ? 'bg-primary-foreground text-primary' : 'bg-foreground text-background'
              )}
            >
              {data.primaryLabel}
            </BlockLink>
          )}
          {data.secondaryLabel && data.secondaryUrl && (
            <BlockLink
              href={data.secondaryUrl}
              className={cn(
                BUTTON,
                'border',
                brand ? 'border-primary-foreground/40' : 'border-border/50'
              )}
            >
              {data.secondaryLabel}
            </BlockLink>
          )}
        </div>
      )}
    </section>
  );
};

/* ---------------------------------------------------------------- faq */

export const FaqBlock: React.FC<{ data: IFaqBlockData }> = ({ data }) => {
  const items = data.items.filter(item => item.question);
  if (!items.length) return null;
  return (
    <section>
      {data.title && <h2 className="mb-3 text-title font-bold">{data.title}</h2>}
      <div className="divide-y divide-border/50 rounded-2xl border border-border/50">
        {items.map((item, index) => (
          <details key={index} className="group">
            <summary className="flex min-h-13 cursor-pointer list-none items-center gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{item.question}</span>
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            {item.answer && (
              <p className="px-4 pb-4 text-body whitespace-pre-line text-muted-foreground">
                {item.answer}
              </p>
            )}
          </details>
        ))}
      </div>
    </section>
  );
};

/* ---------------------------------------------------------------- quote */

export const QuoteBlock: React.FC<{ data: IQuoteBlockData }> = ({ data }) => {
  if (!data.text) return null;
  return (
    <figure className="rounded-3xl bg-foreground/[0.04] p-6 sm:p-8">
      <Quote className="size-7 text-muted-foreground/60" aria-hidden="true" />
      <blockquote className="mt-3 text-lg leading-relaxed font-medium whitespace-pre-line sm:text-xl">
        {data.text}
      </blockquote>
      {(data.author || data.role) && (
        <figcaption className="mt-4 text-body">
          {data.author && <span className="font-bold">{data.author}</span>}
          {data.role && (
            <span className="text-muted-foreground">
              {data.author ? ' · ' : ''}
              {data.role}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
