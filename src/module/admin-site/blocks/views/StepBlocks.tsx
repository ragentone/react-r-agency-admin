import { cn } from '@ui/lib/utils';
import React, { useId, useState } from 'react';

import { SitePageHtml } from '../../components/SitePageHtml';
import { type IStatsBlockData, type IStepsBlockData, type ITabsBlockData } from '../types';

/* ---------------------------------------------------------------- stats */

export const StatsBlock: React.FC<{ data: IStatsBlockData }> = ({ data }) => {
  const items = data.items.filter(item => item.value || item.label);
  if (!items.length) return null;
  return (
    <section>
      {data.title && <h2 className="mb-4 text-title font-bold">{data.title}</h2>}
      <dl
        className={cn(
          'grid grid-cols-2 gap-3',
          items.length === 3 && 'sm:grid-cols-3',
          items.length >= 4 && 'sm:grid-cols-4'
        )}
      >
        {items.map((item, index) => (
          <div key={index} className="rounded-2xl bg-foreground/[0.04] p-4 sm:p-5">
            <dd className="text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
              {item.value}
            </dd>
            <dt className="mt-1 text-caption text-muted-foreground">{item.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
};

/* ---------------------------------------------------------------- steps */

/** Numbered steps on a vertical line. */
export const StepsBlock: React.FC<{ data: IStepsBlockData }> = ({ data }) => {
  const items = data.items.filter(item => item.title || item.text);
  if (!items.length) return null;
  return (
    <section>
      {data.title && <h2 className="mb-5 text-title font-bold">{data.title}</h2>}
      <ol className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-border">
        {items.map((item, index) => (
          <li key={index} className="relative flex gap-4">
            <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-caption font-bold text-background tabular-nums">
              {index + 1}
            </span>
            <div className="min-w-0 pt-1">
              {item.title && <h3 className="font-bold">{item.title}</h3>}
              {item.text && (
                <p className="mt-0.5 text-body whitespace-pre-line text-muted-foreground">
                  {item.text}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

/* ---------------------------------------------------------------- tabs */

export const TabsBlock: React.FC<{ data: ITabsBlockData }> = ({ data }) => {
  const items = data.items.filter(item => item.label);
  const [active, setActive] = useState(0);
  const baseId = useId();
  if (!items.length) return null;
  const current = Math.min(active, items.length - 1);
  return (
    <section>
      {data.title && <h2 className="mb-4 text-title font-bold">{data.title}</h2>}
      <div
        role="tablist"
        aria-label={data.title || undefined}
        className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 scrollbar-hide sm:mx-0 sm:px-0"
      >
        {items.map((item, index) => (
          <button
            key={index}
            id={`${baseId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === current}
            aria-controls={`${baseId}-panel-${index}`}
            onClick={() => setActive(index)}
            className={cn(
              'h-10 shrink-0 rounded-full px-4 text-body font-semibold transition-colors',
              index === current
                ? 'bg-foreground text-background'
                : 'border border-border/50 text-muted-foreground hover:text-foreground'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        id={`${baseId}-panel-${current}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${current}`}
        className="mt-4"
      >
        <SitePageHtml html={items[current].html} />
      </div>
    </section>
  );
};
