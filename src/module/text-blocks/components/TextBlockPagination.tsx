import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { TEXT_BLOCK_PAGE_SIZES } from '../const';

/** Page size (selectable) and previous / next, with the current page of the total. */
export const TextBlockPagination: React.FC<{
  page: number;
  pageCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}> = ({ page, pageCount, pageSize, onPageChange, onPageSizeChange }) => {
  const { t } = useTranslation('text-blocks');
  return (
    <nav
      aria-label={t('pagination.label')}
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-2">
        <span className="text-caption text-muted-foreground">{t('pagination.rowsPerPage')}</span>
        <Select value={String(pageSize)} onValueChange={next => onPageSizeChange(Number(next))}>
          <SelectTrigger className="h-9 w-20 rounded-xl border-border/50 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TEXT_BLOCK_PAGE_SIZES.map(size => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <Button
          variant="outline"
          size="icon-md"
          className="rounded-xl border-border/50"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label={t('pagination.previous')}
          title={t('pagination.previous')}
        >
          ‹
        </Button>
        <span className="text-caption text-muted-foreground">
          {t('pagination.page', { page, count: pageCount })}
        </span>
        <Button
          variant="outline"
          size="icon-md"
          className="rounded-xl border-border/50"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          aria-label={t('pagination.next')}
          title={t('pagination.next')}
        >
          ›
        </Button>
      </div>
    </nav>
  );
};
