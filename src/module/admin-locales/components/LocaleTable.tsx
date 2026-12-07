import { Badge } from '@ui/shad-cn/components/badge.tsx';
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

import type { ILocaleItem } from '../types';

/** All languages as a table: name, time zone, base marker and status. A row opens its config drawer. */
export const LocaleTable: React.FC<{ locales: ILocaleItem[]; onOpen: (code: string) => void }> = ({
  locales,
  onOpen,
}) => {
  const { t } = useTranslation('admin-locales');
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('column.language')}</TableHead>
          <TableHead>{t('column.code')}</TableHead>
          <TableHead>{t('column.zone')}</TableHead>
          <TableHead>{t('column.base')}</TableHead>
          <TableHead>{t('column.status')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {locales.map(locale => (
          <TableRow
            key={locale.code}
            className="cursor-pointer"
            onClick={() => onOpen(locale.code)}
          >
            <TableCell>
              <button
                type="button"
                onClick={() => onOpen(locale.code)}
                className="text-left font-bold focus-visible:ring-2 focus-visible:outline-none"
              >
                {locale.name}
              </button>
            </TableCell>
            <TableCell className="font-mono text-muted-foreground">{locale.code}</TableCell>
            <TableCell>{locale.timezone}</TableCell>
            <TableCell>
              {locale.isBase ? (
                <Badge variant="outline" className="border-border/50">
                  {t('base')}
                </Badge>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>{t(locale.active ? 'active' : 'inactive')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
