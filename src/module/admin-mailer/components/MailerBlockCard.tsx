import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailBlock } from '../types';
import { MAIL_PLACEHOLDERS } from './mailer-blocks';

/** One block with its fields, move up/down and delete. Fields depend on the block type. */
export const MailerBlockCard: React.FC<{
  block: IMailBlock;
  index: number;
  total: number;
  onChange: (block: IMailBlock) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}> = ({ block, index, total, onChange, onMove, onRemove }) => {
  const { t } = useTranslation('admin-mailer');
  const set = (field: keyof IMailBlock) => (value: string) =>
    onChange({ ...block, [field]: value });
  const insert = (name: string) => set('text')(`${block.text ?? ''}{${name}}`);
  const hasText = ['heading', 'text', 'muted', 'callout'].includes(block.type);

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

      {hasText && (
        <div className="flex flex-col gap-2">
          <Label htmlFor={`b-${block.id}`}>{t('builder.fields.text')}</Label>
          <Textarea
            id={`b-${block.id}`}
            rows={2}
            value={block.text ?? ''}
            onChange={e => set('text')(e.target.value)}
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="self-start">
                {t('builder.placeholder')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {MAIL_PLACEHOLDERS.map(name => (
                <DropdownMenuItem key={name} onSelect={() => insert(name)}>
                  {`{${name}}`}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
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
          <Textarea
            id={`h-${block.id}`}
            rows={6}
            className="font-mono"
            value={block.html ?? ''}
            onChange={e => set('html')(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};
