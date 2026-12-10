import { Columns2, Rows2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  type ITableBlockData,
  SITE_PAGE_TABLE_COLUMNS_MAX,
  SITE_PAGE_TABLE_ROWS_MAX,
} from '../types';
import { PILL_BUTTON } from './table.utils';
import { TableGridHead } from './TableGridHead';
import { TableGridRows } from './TableGridRows';
import { useTableGrid } from './use.table.grid';

/** Editable grid of a table block: header row, cell rows, add row / column. */
export const TableGrid: React.FC<{
  data: ITableBlockData;
  onChange: (data: ITableBlockData) => void;
  disabled?: boolean;
}> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const grid = useTableGrid(data, onChange);
  const { gridRef, addRow, addColumn } = grid;
  const { columns, rows } = data;
  const count = columns.length;

  return (
    <div>
      <div
        ref={gridRef}
        className="-mx-3 overflow-x-auto overscroll-x-contain px-3 pb-1 sm:mx-0 sm:px-0"
      >
        <table className="w-max min-w-full border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              <TableGridHead data={data} grid={grid} disabled={disabled} />
              <th
                aria-hidden="true"
                className="border-b border-border/50 bg-foreground/[0.04] p-1 rounded-tr-xl"
              />
            </tr>
          </thead>
          <tbody>
            <TableGridRows data={data} grid={grid} disabled={disabled} />
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => addRow()}
          disabled={disabled || rows.length >= SITE_PAGE_TABLE_ROWS_MAX}
          className={PILL_BUTTON}
        >
          <Rows2 className="size-4" aria-hidden="true" />
          {t('blocks.table.addRow')}
        </button>
        <button
          type="button"
          onClick={addColumn}
          disabled={disabled || count >= SITE_PAGE_TABLE_COLUMNS_MAX}
          className={PILL_BUTTON}
        >
          <Columns2 className="size-4" aria-hidden="true" />
          {t('blocks.table.addColumn')}
        </button>
        <span className="ml-auto text-caption text-muted-foreground tabular-nums">
          {t('blocks.table.size', { columns: count, rows: rows.length })}
        </span>
      </div>
      <p className="mt-2 text-caption text-muted-foreground">{t('blocks.table.pasteHint')}</p>
    </div>
  );
};

/** Replace the whole table with pasted spreadsheet / CSV data. */
