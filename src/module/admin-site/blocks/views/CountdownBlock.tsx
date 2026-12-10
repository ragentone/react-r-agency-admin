import { cn } from '@ui/lib/utils';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type ICountdownBlockData } from '../types';
import { BlockLink } from './BlockLink';
import { BUTTON } from './TextBlocks';

/* ---------------------------------------------------------------- countdown */

const remaining = (target: number) => {
  const ms = Math.max(0, target - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
};

export const CountdownBlock: React.FC<{ data: ICountdownBlockData }> = ({ data }) => {
  const { t, i18n } = useTranslation('admin-site');
  const target = new Date(data.target).getTime();
  const [, tick] = useState(0);
  const valid = Number.isFinite(target);
  const left = remaining(valid ? target : 0);

  useEffect(() => {
    if (!valid || left.done) return;
    const timer = window.setInterval(() => tick(value => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [valid, left.done]);

  if (!valid) return null;
  const date = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(target);
  const parts = [
    ['days', left.days],
    ['hours', left.hours],
    ['minutes', left.minutes],
    ['seconds', left.seconds],
  ] as const;

  return (
    <section className="rounded-3xl bg-foreground/[0.04] p-6 text-center sm:p-8">
      {data.title && <h2 className="text-title font-bold sm:text-2xl">{data.title}</h2>}
      <p className="mt-1 text-caption text-muted-foreground">{date}</p>
      {left.done ? (
        <p className="mt-5 text-lg font-bold">{data.doneText || t('blocks.countdown.done')}</p>
      ) : (
        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
          {parts.map(([unit, value]) => (
            <div key={unit} className="rounded-2xl bg-background p-2 sm:p-3">
              <div className="text-2xl font-bold tabular-nums sm:text-4xl">
                {String(value).padStart(unit === 'days' ? 1 : 2, '0')}
              </div>
              <div className="text-micro text-muted-foreground sm:text-caption">
                {t(`blocks.countdown.${unit}`, { count: value })}
              </div>
            </div>
          ))}
        </div>
      )}
      {data.buttonLabel && data.buttonUrl && (
        <div className="mt-5">
          <BlockLink href={data.buttonUrl} className={cn(BUTTON, 'bg-foreground text-background')}>
            {data.buttonLabel}
          </BlockLink>
        </div>
      )}
    </section>
  );
};
