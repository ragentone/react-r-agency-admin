import { cn } from '@ui/lib/utils';
import { ArrowDown, ArrowUp, ChevronDown, Copy, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BlockAccessBadge } from '../fields/BlockAccessBadge';
import { BlockAccessField } from '../fields/BlockAccessField';
import { BlockAnchorField } from '../fields/BlockAnchorField';
import { BlockBackgroundField } from '../fields/BlockBackgroundField';
import { BlockWidthField } from '../fields/BlockWidthField';
import type { PageBlock } from '../types';
import { blockIcon, blockLabel, blockSummary } from '../utils/meta';
import { BlockEditor } from './BlockEditors';

const ICON_BUTTON =
  'grid size-9 place-items-center rounded-full transition-colors hover:bg-foreground/10 disabled:opacity-30';

interface IBlockListItemProps {
  block: PageBlock;
  index: number;
  count: number;
  open: boolean;
  full: boolean;
  disabled?: boolean;
  /** Anchors of the other blocks – an anchor must be unique on the page. */
  takenAnchors: string[];
  onToggle: () => void;
  onMove: (delta: number) => void;
  onDuplicate: () => void;
  onRemove: () => void;
  onChange: (block: PageBlock) => void;
}

/** One block of the page builder: header (type, summary) and, when open, actions + editor. */
export const BlockListItem: React.FC<IBlockListItemProps> = ({
  block,
  index,
  count,
  open,
  full,
  disabled,
  takenAnchors,
  onToggle,
  onMove,
  onDuplicate,
  onRemove,
  onChange: update,
}) => {
  const { t } = useTranslation('admin-site');
  const icon = blockIcon(block);
  const summary = blockSummary(block);
  return (
    <li
      id={`block-${block.id}`}
      className={cn(
        'scroll-mt-4 rounded-2xl border transition-colors',
        open ? 'border-foreground/25 bg-foreground/[0.015]' : 'border-border/50'
      )}
    >
      <button
        type="button"
        onClick={() => onToggle()}
        aria-expanded={open}
        aria-controls={`block-panel-${block.id}`}
        className="flex w-full items-center gap-3 px-3 py-2.5 text-left"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-foreground/[0.07]">
          {React.createElement(icon, { className: 'size-4', 'aria-hidden': true })}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-body font-semibold">
            {t(blockLabel(block), { defaultValue: block.type })}
          </span>
          <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
            <BlockAccessBadge block={block} />
            {block.anchor && (
              <span className="shrink-0 font-semibold text-foreground">#{block.anchor}</span>
            )}
            <span className="min-w-0 truncate">{summary || t('blocks.noContent')}</span>
          </span>
        </span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 text-muted-foreground transition-transform',
            open && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={`block-panel-${block.id}`} className="border-t border-border/50">
          <div className="flex items-center gap-0.5 px-2 py-1.5">
            <button
              type="button"
              onClick={() => onMove(-1)}
              disabled={disabled || index === 0}
              aria-label={t('blocks.action.up')}
              className={ICON_BUTTON}
            >
              <ArrowUp className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onMove(1)}
              disabled={disabled || index === count - 1}
              aria-label={t('blocks.action.down')}
              className={ICON_BUTTON}
            >
              <ArrowDown className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onDuplicate()}
              disabled={disabled || full}
              aria-label={t('blocks.action.duplicate')}
              className={ICON_BUTTON}
            >
              <Copy className="size-4" />
            </button>
            <span className="flex-1" />
            <button
              type="button"
              onClick={() => onRemove()}
              disabled={disabled}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-caption font-bold text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-30"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {t('blocks.action.remove')}
            </button>
          </div>
          <div className="space-y-4 px-3 pt-1 pb-4">
            <BlockEditor block={block} onChange={update} disabled={disabled} />
            <BlockAccessField block={block} onChange={update} disabled={disabled} />
            <BlockWidthField block={block} onChange={update} disabled={disabled} />
            <BlockBackgroundField block={block} onChange={update} disabled={disabled} />
            <BlockAnchorField
              block={block}
              taken={takenAnchors}
              onChange={update}
              disabled={disabled}
            />
          </div>
        </div>
      )}
    </li>
  );
};
