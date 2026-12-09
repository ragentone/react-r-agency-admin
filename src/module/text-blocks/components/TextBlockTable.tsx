import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { textBlockTitle, useAdminLocale } from '../text.block.title';
import type { ITextBlockItem } from '../types';

/** One page of blocks as a table: selection, title, key, type and visibility. */
export const TextBlockTable: React.FC<{
  blocks: ITextBlockItem[];
  selected: Set<string>;
  onToggle: (key: string) => void;
  onToggleAll: (keys: string[], checked: boolean) => void;
  onOpen: (block: ITextBlockItem) => void;
}> = ({ blocks, selected, onToggle, onToggleAll, onOpen }) => {
  const { t } = useTranslation('text-blocks');
  const locale = useAdminLocale();
  const keys = blocks.map(block => block.key);
  const allSelected = keys.length > 0 && keys.every(key => selected.has(key));
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              checked={allSelected}
              onCheckedChange={checked => onToggleAll(keys, checked === true)}
              aria-label={t('selection.all')}
            />
          </TableHead>
          <TableHead>{t('column.title')}</TableHead>
          <TableHead>{t('column.key')}</TableHead>
          <TableHead className="hidden md:table-cell">{t('column.type')}</TableHead>
          <TableHead className="hidden md:table-cell">{t('column.visibility')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {blocks.map(block => (
          <TableRow key={block.key} className="cursor-pointer" onClick={() => onOpen(block)}>
            <TableCell onClick={event => event.stopPropagation()}>
              <Checkbox
                checked={selected.has(block.key)}
                onCheckedChange={() => onToggle(block.key)}
                aria-label={t('selection.one')}
              />
            </TableCell>
            <TableCell className="max-w-64">
              <button
                type="button"
                onClick={() => onOpen(block)}
                className="block w-full truncate text-left font-bold focus-visible:ring-2 focus-visible:outline-none"
              >
                {textBlockTitle(block, locale)}
              </button>
            </TableCell>
            <TableCell className="font-mono text-caption text-muted-foreground">{block.key}</TableCell>
            <TableCell className="hidden md:table-cell">{t(`type.${block.type}`)}</TableCell>
            <TableCell className="hidden md:table-cell">
              {t(`visibility.${block.visibility}`)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
