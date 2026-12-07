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

import type { ITextBlockItem } from '../types';

/** One page of blocks as a table: key, title, type and visibility. */
export const TextBlockTable: React.FC<{
  blocks: ITextBlockItem[];
  onOpen: (block: ITextBlockItem) => void;
}> = ({ blocks, onOpen }) => {
  const { t } = useTranslation('text-blocks');
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('column.key')}</TableHead>
          <TableHead>{t('column.title')}</TableHead>
          <TableHead className="hidden md:table-cell">{t('column.type')}</TableHead>
          <TableHead className="hidden md:table-cell">{t('column.visibility')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {blocks.map(block => (
          <TableRow key={block.key} className="cursor-pointer" onClick={() => onOpen(block)}>
            <TableCell>
              <button
                type="button"
                onClick={() => onOpen(block)}
                className="text-left font-mono text-caption focus-visible:ring-2 focus-visible:outline-none"
              >
                {block.key}
              </button>
            </TableCell>
            <TableCell className="font-bold">{block.title}</TableCell>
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
