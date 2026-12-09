import { HtmlEditorToolbarButton } from '@core/editor/html/components/HtmlEditorToolbarButton';
import { AppDialog } from '@ui/components/AppDialog.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@ui/shad-cn/components/table.tsx';
import { Braces, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { matchesTextBlock, textBlockTitle, useAdminLocale } from '../text.block.title';
import type { ITextBlockItem } from '../types';

const PAGE_SIZE = 25;

/** The token that puts the text of a block into another block. */
export const textBlockToken = (key: string): string => `{{i18n:${key}}}`;

/**
 * Searchable dialog of text blocks, 25 per page. A pick hands its token to `onPick`. Opened from a
 * toolbar button in the HTML editor and next to the plain text fields. `exclude` hides the block being edited.
 */
export const TextBlockPicker: React.FC<{
  blocks: ITextBlockItem[];
  exclude?: string | null;
  onPick: (token: string) => void;
}> = ({ blocks, exclude, onPick }) => {
  const { t } = useTranslation('text-blocks');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const locale = useAdminLocale();
  const shown = blocks.filter(
    block => block.key !== exclude && matchesTextBlock(block, query, locale)
  );
  const pageCount = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const pageItems = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const pick = (key: string) => {
    onPick(textBlockToken(key));
    setOpen(false);
  };

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQuery('');
      setPage(1);
    }
  };

  return (
    <>
      <HtmlEditorToolbarButton label={t('picker.label')} onClick={() => setOpen(true)}>
        <Braces className="size-4" />
      </HtmlEditorToolbarButton>
      <AppDialog
        open={open}
        onOpenChange={changeOpen}
        title={t('picker.label')}
        size="lg"
        bodyClassName="flex min-h-0 flex-col gap-3 overflow-hidden p-4"
        footer={
            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-md"
                className="rounded-xl border-border/50"
                aria-label={t('pagination.previous')}
                title={t('pagination.previous')}
                disabled={current <= 1}
                onClick={() => setPage(current - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <span className="text-caption text-muted-foreground">
                {t('pagination.page', { page: current, count: pageCount })}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon-md"
                className="rounded-xl border-border/50"
                aria-label={t('pagination.next')}
                title={t('pagination.next')}
                disabled={current >= pageCount}
                onClick={() => setPage(current + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
        }
      >
        <div className="flex flex-col gap-3">
          <Input
            type="search"
            value={query}
            placeholder={t('picker.search')}
            aria-label={t('picker.search')}
            onChange={event => {
              setQuery(event.target.value);
              setPage(1);
            }}
            className="h-9 rounded-xl border-border/50 text-sm"
          />
          <div className="h-[340px] overflow-x-hidden overflow-y-auto">
            {pageItems.length === 0 && (
              <p className="px-2 py-3 text-caption text-muted-foreground">{t('picker.empty')}</p>
            )}
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>{t('column.key')}</TableHead>
                  <TableHead>{t('column.title')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageItems.map(block => (
                  <TableRow key={block.key} className="cursor-pointer" onClick={() => pick(block.key)}>
                    <TableCell className="truncate font-mono text-caption">{block.key}</TableCell>
                    <TableCell className="truncate text-muted-foreground">{textBlockTitle(block, locale)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </AppDialog>
    </>
  );
};
