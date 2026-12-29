import { rowOpenProps } from '@ui/admin-kit/list/row-open';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { DocSortKey, IDocSort } from '../hooks/use.docs.table';
import type { IAdminDoc } from '../types';
import { AdminDocsSortHead } from './AdminDocsSortHead';

export interface IAdminDocsListProps {
  /** Already filtered and sorted. */
  docs: IAdminDoc[];
  /** A search is active: an empty list means "no hits". */
  filtered: boolean;
  sort: IDocSort;
  onSort: (column: DocSortKey) => void;
  loading: boolean;
  error: boolean;
  onOpen: (slug: string) => void;
  onRetry: () => void;
}

/** Table with one row per doc (title + file name); loading, error and empty states. */
export const AdminDocsList: React.FC<IAdminDocsListProps> = ({
  docs,
  filtered,
  sort,
  onSort,
  loading,
  error,
  onOpen,
  onRetry,
}) => {
  const { t, i18n } = useTranslation('admin-system');
  const day = (iso?: string) =>
    iso
      ? new Date(iso).toLocaleDateString(i18n.language, {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        })
      : '–';

  if (loading && docs.length === 0) {
    return (
      <div className="flex flex-col gap-2 p-4">
        {[0, 1, 2].map(index => (
          <Skeleton key={index} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex flex-col items-start gap-3 px-4 py-6">
        <p className="text-body text-muted-foreground">{t('docs.error')}</p>
        <Button variant="outline" onClick={onRetry}>
          {t('retry')}
        </Button>
      </div>
    );
  }
  if (docs.length === 0) {
    return (
      <p className="px-4 py-6 text-body text-muted-foreground">
        {t(filtered ? 'docs.search.none' : 'docs.empty')}
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/50 hover:bg-transparent">
          <AdminDocsSortHead
            column="title"
            label={t('docs.column.title')}
            sort={sort}
            onSort={onSort}
          />
          <AdminDocsSortHead
            column="file"
            label={t('docs.column.file')}
            sort={sort}
            onSort={onSort}
            className="hidden sm:table-cell"
          />
          {(['created', 'updated'] as const).map(column => (
            <AdminDocsSortHead
              key={column}
              column={column}
              label={t(`docs.column.${column}`)}
              sort={sort}
              onSort={onSort}
              className="hidden lg:table-cell"
            />
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {docs.map(doc => (
          <TableRow
            key={doc.slug}
            className="cursor-pointer border-border/50 focus-visible:bg-muted focus-visible:outline-none"
            {...rowOpenProps(doc.title, () => onOpen(doc.slug))}
          >
            <TableCell className="w-full px-4 py-3 whitespace-normal">
              <span className="block text-body font-bold break-words text-foreground">
                {doc.title}
              </span>
              <span className="block text-caption break-all text-muted-foreground sm:hidden">
                {doc.slug}.md
              </span>
              <span className="block text-caption text-muted-foreground lg:hidden">
                {t('docs.column.updated')}: {day(doc.updatedAt)}
              </span>
            </TableCell>
            <TableCell className="hidden px-4 py-3 text-caption text-muted-foreground sm:table-cell">
              {doc.slug}.md
            </TableCell>
            {[doc.createdAt, doc.updatedAt].map((date, index) => (
              <TableCell
                key={index}
                className="hidden px-4 py-3 text-caption tabular-nums text-muted-foreground lg:table-cell"
              >
                {day(date)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
