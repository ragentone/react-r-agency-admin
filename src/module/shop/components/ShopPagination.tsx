import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

export const PAGE_SIZES = [10, 25, 50, 100];

/** Page size and page switch under a table. */
export const ShopPagination: React.FC<{
  page: number;
  size: number;
  total: number;
  onPage: (page: number) => void;
  onSize: (size: number) => void;
}> = ({ page, size, total, onPage, onSize }) => {
  const { t } = useTranslation('shop');
  const pages = Math.max(1, Math.ceil(total / size));
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-body">
      <label className="flex items-center gap-2">
        <span className="text-muted-foreground">{t('orders.pagination.perPage')}</span>
        <Select value={String(size)} onValueChange={value => onSize(Number(value))}>
          <SelectTrigger aria-label={t('orders.pagination.perPage')} className="h-9 w-24 rounded-md border-border/50 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_SIZES.map(value => (
              <SelectItem key={value} value={String(value)}>
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </label>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-border/50"
          aria-label={t('orders.pagination.prev')}
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <span className="min-w-28 text-center tabular-nums">
          {t('orders.pagination.page', { page, pages })}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-border/50"
          aria-label={t('orders.pagination.next')}
          disabled={page >= pages}
          onClick={() => onPage(page + 1)}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
};
