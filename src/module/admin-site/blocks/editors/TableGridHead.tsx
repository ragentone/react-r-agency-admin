import { cn } from '@ui/lib/utils';
import { AlignLeft, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITableBlockData } from '../types';
import { ALIGN_ICON, ALIGN_NEXT, CELL_INPUT, ICON_BUTTON, LABEL_MAX } from './table.utils';
import type { TableGridActions } from './use.table.grid';

/** Header row of the table grid: column number, alignment, remove, label input. */
export const TableGridHead: React.FC<{
  data: ITableBlockData;
  grid: TableGridActions;
  disabled?: boolean;
}> = ({ data, grid, disabled }) => {
  const { t } = useTranslation('admin-site');
  const { columns } = data;
  const count = columns.length;
  const { setColumn, removeColumn, onCellKeyDown, onCellPaste } = grid;
  return (
    <>
      {columns.map((column, index) => {
        const AlignIcon = ALIGN_ICON[column.align] ?? AlignLeft;
        return (
          <th
            key={index}
            scope="col"
            className="border-b border-border/50 bg-foreground/[0.04] p-1 align-bottom font-normal first:rounded-tl-xl last:rounded-tr-xl"
          >
            <div className="flex items-center justify-between gap-1 px-1 pb-0.5">
              <span className="text-micro font-semibold text-muted-foreground tabular-nums">
                {t('blocks.table.column', { index: index + 1 })}
              </span>
              <span className="flex">
                <button
                  type="button"
                  onClick={() =>
                    setColumn(index, {
                      ...column,
                      align: ALIGN_NEXT[column.align] ?? 'left',
                    })
                  }
                  disabled={disabled}
                  aria-label={t('blocks.table.alignValue', {
                    value: t(`blocks.position.h.${column.align}`),
                  })}
                  title={t(`blocks.position.h.${column.align}`)}
                  className={ICON_BUTTON}
                >
                  <AlignIcon className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeColumn(index)}
                  disabled={disabled || count <= 1}
                  aria-label={t('blocks.table.removeColumn')}
                  className={cn(ICON_BUTTON, 'hover:bg-destructive/10 hover:text-destructive')}
                >
                  <X className="size-4" />
                </button>
              </span>
            </div>
            <input
              data-cell={`-1:${index}`}
              value={column.label}
              maxLength={LABEL_MAX}
              onChange={e => setColumn(index, { ...column, label: e.target.value })}
              onKeyDown={e => onCellKeyDown(e, -1, index)}
              onPaste={e => onCellPaste(e, -1, index)}
              placeholder={t('blocks.table.columnLabel')}
              aria-label={t('blocks.table.columnLabelOf', { index: index + 1 })}
              disabled={disabled}
              className={cn(CELL_INPUT, 'font-bold')}
            />
          </th>
        );
      })}
    </>
  );
};
