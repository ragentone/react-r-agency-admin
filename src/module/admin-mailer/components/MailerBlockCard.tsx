import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailBlock, IMailPlaceholder } from '../types';
import { MailerRichField } from './MailerRichField';

const TEXT_TYPES = ['heading', 'text', 'muted', 'callout'];

/** One block with its fields, move up/down and delete. Fields depend on the block type. */
export const MailerBlockCard: React.FC<{
  block: IMailBlock;
  index: number;
  total: number;
  placeholders: IMailPlaceholder[];
  onChange: (block: IMailBlock) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}> = ({ block, index, total, placeholders, onChange, onMove, onRemove }) => {
  const { t } = useTranslation('admin-mailer');
  const set = (field: keyof IMailBlock) => (value: string) =>
    onChange({ ...block, [field]: value });

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/50 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold">{t(`builder.types.${block.type}`)}</span>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('builder.up')}
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('builder.down')}
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('builder.remove')}
            onClick={onRemove}
          >
            <Trash2 />
          </Button>
        </div>
      </div>

      {TEXT_TYPES.includes(block.type) && (
        <div className="flex flex-col gap-2">
          <Label htmlFor={`b-${block.id}`}>{t('builder.fields.text')}</Label>
          <MailerRichField
            id={`b-${block.id}`}
            mode="text"
            placeholders={placeholders}
            value={block.text ?? ''}
            onChange={set('text')}
          />
        </div>
      )}

      {block.type === 'button' && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor={`l-${block.id}`}>{t('builder.fields.label')}</Label>
            <Input
              size="lg"
              className="w-full min-w-0"
              id={`l-${block.id}`}
              value={block.label ?? ''}
              onChange={e => set('label')(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`u-${block.id}`}>{t('builder.fields.url')}</Label>
            <Input
              size="lg"
              className="w-full min-w-0"
              id={`u-${block.id}`}
              value={block.url ?? ''}
              onChange={e => set('url')(e.target.value)}
            />
          </div>
        </div>
      )}

      {block.type === 'html' && (
        <div className="flex flex-col gap-2">
          <Label htmlFor={`h-${block.id}`}>{t('builder.fields.html')}</Label>
          <MailerRichField
            id={`h-${block.id}`}
            mode="html"
            placeholders={placeholders}
            value={block.html ?? ''}
            onChange={set('html')}
          />
        </div>
      )}
    </div>
  );
};
