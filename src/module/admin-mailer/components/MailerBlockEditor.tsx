import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailBlock, IMailPlaceholder, MailBlockType } from '../types';
import { newBlock } from './mailer-blocks';
import { MailerBlockAdd } from './MailerBlockAdd';
import { MailerBlockCard } from './MailerBlockCard';

/** The body of a mail as an ordered list of blocks: add, edit, move, remove. */
export const MailerBlockEditor: React.FC<{
  blocks: IMailBlock[];
  placeholders: IMailPlaceholder[];
  onChange: (blocks: IMailBlock[]) => void;
}> = ({ blocks, placeholders, onChange }) => {
  const { t } = useTranslation('admin-mailer');

  const move = (index: number, direction: -1 | 1) => {
    const to = index + direction;
    if (to < 0 || to >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[to]] = [next[to], next[index]];
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-3">
      {blocks.length === 0 && (
        <Empty className="border-border/50">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Plus />
            </EmptyMedia>
            <EmptyTitle>{t('builder.emptyTitle')}</EmptyTitle>
            <EmptyDescription>{t('builder.empty')}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {blocks.map((block, index) => (
        <MailerBlockCard
          key={block.id}
          block={block}
          index={index}
          total={blocks.length}
          placeholders={placeholders}
          onChange={next => onChange(blocks.map(item => (item.id === block.id ? next : item)))}
          onMove={direction => move(index, direction)}
          onRemove={() => onChange(blocks.filter(item => item.id !== block.id))}
        />
      ))}
      <MailerBlockAdd onAdd={(type: MailBlockType) => onChange([...blocks, newBlock(type)])} />
    </div>
  );
};
