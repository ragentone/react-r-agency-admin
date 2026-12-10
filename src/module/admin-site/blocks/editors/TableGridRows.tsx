import { cn } from '@ui/lib/utils';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITableBlockData } from '../types';
import { CELL_INPUT, CELL_MAX, cellsOf, ICON_BUTTON } from './table.utils';
import type { TableGridActions } from './use.table.grid';

/** Body rows of the table grid: cell inputs plus move / remove buttons. */
export const TableGridRows: React.FC<{
  data: ITableBlockData;
  grid: TableGridActions;
  disabled?: boolean;
}> = ({ data, grid, disabled }) => {
  const { t } = useTranslation('admin-site');
  const { columns, rows } = data;
  const count = columns.length;
  const { setCell, moveRow, removeRow, onCellKeyDown, onCellPaste } = grid;
  return (
    <>
      {rows.map((row, rowIndex) => (
        <tr key={rowIndex} className="group">
          {cellsOf(row, count).map((value, column) => (
            <td key={column} className="border-b border-border/50 p-1">
              <input
                data-cell={`${rowIndex}:${column}`}
                value={value}
                maxLength={CELL_MAX}
                onChange={e => setCell(rowIndex, column, e.target.value)}
                onKeyDown={e => onCellKeyDown(e, rowIndex, column)}
                onPaste={e => onCellPaste(e, rowIndex, column)}
                aria-label={t('blocks.table.cellOf', {
                  row: rowIndex + 1,
                  column: columns[column]?.label || column + 1,
                })}
                disabled={disabled}
                className={cn(
                  CELL_INPUT,
                  column === 0 && data.firstColumn && 'font-semibold',
                  columns[column]?.align === 'center' && 'text-center',
                  columns[column]?.align === 'right' && 'text-right tabular-nums'
                )}
              />
            </td>
          ))}
          <td className="border-b border-border/50 py-1 pr-1">
            <div className="flex">
              <button
                type="button"
                onClick={() => moveRow(rowIndex, -1)}
                disabled={disabled || rowIndex === 0}
                aria-label={t('blocks.action.up')}
                className={ICON_BUTTON}
              >
                <ArrowUp className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => moveRow(rowIndex, 1)}
                disabled={disabled || rowIndex === rows.length - 1}
                aria-label={t('blocks.action.down')}
                className={ICON_BUTTON}
              >
                <ArrowDown className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => removeRow(rowIndex)}
                disabled={disabled}
                aria-label={t('blocks.table.removeRow')}
                className={cn(ICON_BUTTON, 'hover:bg-destructive/10 hover:text-destructive')}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
};
