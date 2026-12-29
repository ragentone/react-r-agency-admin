import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import { History, List, MessageSquare } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ITicketEntry } from '../../types';
import { EmptyState } from '../EmptyState';
import { Initials } from './Initials';
import { RichText } from './RichText';
import { TicketComment } from './TicketComment';

const TABS = { all: List, comments: MessageSquare, history: History };

/** Comments (replies, internal notes) and history (status changes). */
export const TicketActivity: React.FC<{
  entries: ITicketEntry[];
  canReply: boolean;
  busy: boolean;
  onSend: (text: string, internal: boolean) => Promise<boolean>;
}> = ({ entries, canReply, busy, onSend }) => {
  const { t, i18n } = useTranslation('admin-planning');
  const [tab, setTab] = useState<string>('all');
  const shown = entries.filter(
    entry => tab === 'all' || (entry.kind === 'status') === (tab === 'history')
  );

  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold">{t('activity.title')}</h3>
      <ToggleGroup
        type="single"
        value={tab}
        onValueChange={next => next && setTab(next)}
        className="w-fit rounded-xl border border-border/50 p-0.5"
      >
        {Object.entries(TABS).map(([key, Icon]) => (
          <ToggleGroupItem key={key} value={key} className="gap-1.5">
            <Icon aria-hidden className="size-4" />
            {t(`activity.${key}`)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {tab !== 'history' && <TicketComment canReply={canReply} busy={busy} onSend={onSend} />}
      {!shown.length && (
        <EmptyState compact icon={TABS[tab as keyof typeof TABS]} title={t('activity.empty')} />
      )}
      {[...shown].reverse().map(entry => (
        <div key={entry.id} className="flex gap-2 text-sm">
          <Initials name={entry.author} />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{entry.author ?? '–'}</span>{' '}
              {new Date(entry.at).toLocaleString(i18n.language)}
              {entry.kind === 'note' && ` · ${t('activity.note')}`}
              {entry.kind === 'reply' && ` · ${t('activity.reply')}`}
            </p>
            {entry.kind === 'status' ? (
              <p>{t('activity.status', { status: t(`status.${entry.text}`) })}</p>
            ) : (
              <RichText html={entry.text} />
            )}
          </div>
        </div>
      ))}
    </section>
  );
};
