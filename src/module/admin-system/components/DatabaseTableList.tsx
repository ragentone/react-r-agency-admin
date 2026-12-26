import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import { Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { DbUsageStatus, IDbUsageTable } from '../types';

const BADGE: Record<DbUsageStatus, 'destructive' | 'secondary' | 'outline'> = {
  unknown: 'destructive',
  'plugin-orphan': 'destructive',
  storage: 'secondary',
  'in-use': 'outline',
};

/** Only tables the code does not know can be dropped (the runtime checks this again). */
export const isDroppable = (table: IDbUsageTable) =>
  table.status === 'unknown' || table.status === 'plugin-orphan';

interface Props {
  tables: IDbUsageTable[];
  selected: ReadonlySet<string>;
  onSelect: (names: string[], on: boolean) => void;
  onDrop: (name: string) => void;
}

/** One row per table, candidates first (the list is already sorted by the runtime). */
export const DatabaseTableList: React.FC<Props> = ({ tables, selected, onSelect, onDrop }) => {
  const { t, i18n } = useTranslation('admin-system');
  if (!tables.length) {
    return (
      <p className="py-8 text-center text-caption text-muted-foreground">
        {t('system.database.empty')}
      </p>
    );
  }
  const droppable = tables.filter(isDroppable).map(table => table.name);
  const marked = droppable.filter(name => selected.has(name)).length;
  const all = marked === droppable.length && marked > 0;
  const format = new Intl.NumberFormat(i18n.language);

  return (
    <Table aria-label={t('system.database.listLabel')}>
      <TableHeader>
        <TableRow className="border-border/50">
          <TableHead className="w-8">
            {droppable.length > 0 && (
              <Checkbox
                checked={all ? true : marked ? 'indeterminate' : false}
                onCheckedChange={() => onSelect(droppable, !all)}
                aria-label={t('system.database.drop.selectAll')}
              />
            )}
          </TableHead>
          <TableHead>{t('system.database.drop.table')}</TableHead>
          <TableHead className="hidden text-right sm:table-cell">
            {t('system.database.drop.rows')}
          </TableHead>
          <TableHead className="hidden md:table-cell">{t('system.database.drop.state')}</TableHead>
          <TableHead className="w-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {tables.map(table => (
          <TableRow
            key={table.name}
            className="border-border/50"
            data-state={selected.has(table.name) ? 'selected' : undefined}
          >
            <TableCell>
              {isDroppable(table) && (
                <Checkbox
                  checked={selected.has(table.name)}
                  onCheckedChange={on => onSelect([table.name], on === true)}
                  aria-label={t('system.database.drop.select', { name: table.name })}
                />
              )}
            </TableCell>
            <TableCell className="whitespace-normal break-all font-bold">
              {table.name}
              <span className="block text-caption font-normal text-muted-foreground sm:hidden">
                {t('system.database.rows', { count: format.format(table.rows) })}
              </span>
            </TableCell>
            <TableCell className="hidden text-right tabular-nums sm:table-cell">
              {format.format(table.rows)}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <Badge
                variant={BADGE[table.status]}
                className={BADGE[table.status] === 'destructive' ? 'text-white' : 'border-border/50'}
              >
                {t(`system.database.status.${table.status}`)}
              </Badge>
            </TableCell>
            <TableCell>
              {isDroppable(table) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDrop(table.name)}
                  aria-label={t('system.database.drop.one', { name: table.name })}
                >
                  <Trash2 className="size-4" />
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
