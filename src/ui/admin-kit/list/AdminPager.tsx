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

import { ADMIN_PAGE_SIZES } from '../const';

export interface IAdminPagerProps {
  page: number;
  size: number;
  total: number;
  onPage: (page: number) => void;
  onSize: (size: number) => void;
}

/** Page size and page switch under a list. */
export const AdminPager: React.FC<IAdminPagerProps> = ({ page, size, total, onPage, onSize }) => {
  const { t } = useTranslation('base');
  const pages = Math.max(1, Math.ceil(total / size));
  const label = t('adminKit.pager.perPage');
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-body">
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">{label}</span>
        <Select value={String(size)} onValueChange={value => onSize(Number(value))}>
          <SelectTrigger aria-label={label} className="h-9 w-20 border-border/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ADMIN_PAGE_SIZES.map(value => (
              <SelectItem key={value} value={String(value)}>
                {value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-md"
          className="border-border/50"
          aria-label={t('adminKit.pager.prev')}
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <span className="min-w-28 text-center tabular-nums">
          {t('adminKit.pager.page', { page, pages })}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon-md"
          className="border-border/50"
          aria-label={t('adminKit.pager.next')}
          disabled={page >= pages}
          onClick={() => onPage(page + 1)}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
};
