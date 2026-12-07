import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITextBlockItem } from '../types';

/** One block in the list: key, title, type, visibility and the state of each language. */
export const TextBlockRow: React.FC<{ block: ITextBlockItem; onOpen: () => void }> = ({
  block,
  onOpen,
}) => {
  const { t } = useTranslation('text-blocks');
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full flex-col gap-2 rounded-xl border border-border/50 bg-background p-4 text-left transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:outline-none"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-caption text-muted-foreground">{block.key}</span>
        <Badge variant="outline" className="border-border/50">
          {t(`type.${block.type}`)}
        </Badge>
        <Badge variant="outline" className="border-border/50">
          {t(`visibility.${block.visibility}`)}
        </Badge>
      </div>
      <span className="text-body font-bold">{block.title}</span>
      <div className="flex flex-wrap gap-1">
        {Object.entries(block.states).map(([locale, state]) => (
          <Badge key={locale} variant="outline" className="border-border/50">
            {locale.toUpperCase()} · {t(`state.${state}`)}
          </Badge>
        ))}
      </div>
    </button>
  );
};
