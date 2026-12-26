import { Button } from '@ui/shad-cn/components/button.tsx';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IDbUsageTable } from '../types';
import { DatabaseDropDrawer } from './DatabaseDropDrawer';
import { DatabaseTableList, isDroppable } from './DatabaseTableList';

interface Props {
  tables: IDbUsageTable[];
  database: string;
  onDropped: () => void;
}

/** Table list with selection: drop one table by its row or several at once. */
export const DatabaseTables: React.FC<Props> = ({ tables, database, onDropped }) => {
  const { t } = useTranslation('admin-system');
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [asking, setAsking] = useState<string[]>([]);
  // Only what is visible counts, so a hidden filter never drops anything.
  const marked = tables.filter(table => isDroppable(table) && selected.has(table.name));

  const select = (names: string[], on: boolean) =>
    setSelected(current => {
      const next = new Set(current);
      names.forEach(name => (on ? next.add(name) : next.delete(name)));
      return next;
    });

  return (
    <div className="flex flex-col gap-2">
      {marked.length > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border/50 px-3 py-2">
          <span className="text-body font-bold">
            {t('system.database.drop.selected', { count: marked.length })}
          </span>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setAsking(marked.map(table => table.name))}
          >
            <Trash2 className="size-4" />
            {t('system.database.drop.batch')}
          </Button>
        </div>
      )}
      <DatabaseTableList
        tables={tables}
        selected={selected}
        onSelect={select}
        onDrop={name => setAsking([name])}
      />
      <DatabaseDropDrawer
        names={asking}
        database={database}
        onClose={() => setAsking([])}
        onDropped={names => {
          select(names, false);
          onDropped();
        }}
      />
    </div>
  );
};
