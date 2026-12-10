import { useRef } from 'react';

import {
  emptyTableColumn,
  emptyTableRow,
  type ITableBlockData,
  type ITableColumn,
  SITE_PAGE_TABLE_COLUMNS_MAX,
  SITE_PAGE_TABLE_ROWS_MAX,
  TABLE_CELL_KEYS,
} from '../types';
import { cellsOf, LABEL_MAX, parseDelimited, rowOf } from './table.utils';

/** Editing actions of the table grid: cells, columns, rows, Enter / paste handling. */
export const useTableGrid = (data: ITableBlockData, onChange: (data: ITableBlockData) => void) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const { columns, rows } = data;
  const count = columns.length;

  const focusCell = (row: number, column: number) =>
    requestAnimationFrame(() =>
      gridRef.current?.querySelector<HTMLInputElement>(`[data-cell="${row}:${column}"]`)?.focus()
    );

  const setColumn = (index: number, column: ITableColumn) =>
    onChange({ ...data, columns: columns.map((c, i) => (i === index ? column : c)) });

  const setCell = (rowIndex: number, column: number, value: string) =>
    onChange({
      ...data,
      rows: rows.map((row, i) =>
        i === rowIndex ? { ...row, [TABLE_CELL_KEYS[column]]: value } : row
      ),
    });

  const addColumn = () => {
    if (count >= SITE_PAGE_TABLE_COLUMNS_MAX) return;
    onChange({ ...data, columns: [...columns, emptyTableColumn()] });
    focusCell(-1, count);
  };

  /** Removes the column and shifts the cells right of it to the left. */
  const removeColumn = (index: number) =>
    onChange({
      ...data,
      columns: columns.filter((_, i) => i !== index),
      rows: rows.map(row => rowOf(cellsOf(row, count).filter((_, i) => i !== index))),
    });

  const addRow = (focus = true) => {
    if (rows.length >= SITE_PAGE_TABLE_ROWS_MAX) return;
    onChange({ ...data, rows: [...rows, emptyTableRow()] });
    if (focus) focusCell(rows.length, 0);
  };

  const moveRow = (index: number, delta: number) => {
    const next = [...rows];
    const [row] = next.splice(index, 1);
    next.splice(index + delta, 0, row);
    onChange({ ...data, rows: next });
  };

  /** Enter → same column one row down (new row at the end). */
  const onCellKeyDown = (event: React.KeyboardEvent, rowIndex: number, column: number) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (rowIndex + 1 < rows.length) focusCell(rowIndex + 1, column);
    else if (rows.length < SITE_PAGE_TABLE_ROWS_MAX) {
      onChange({ ...data, rows: [...rows, emptyTableRow()] });
      focusCell(rowIndex + 1, column);
    }
  };

  /** Pasting several cells (from a spreadsheet) fills the grid from this cell on. */
  const onCellPaste = (event: React.ClipboardEvent, rowIndex: number, column: number) => {
    const text = event.clipboardData.getData('text/plain');
    if (!/[\t\n]/.test(text.replace(/\n+$/, ''))) return;
    event.preventDefault();
    const pasted = parseDelimited(text);
    // rowIndex -1 = header row.
    const head = rowIndex < 0 ? pasted.shift() : undefined;
    const startRow = Math.max(rowIndex, 0);
    const widest = Math.max(head?.length ?? 0, ...pasted.map(cells => cells.length));
    const nextCount = Math.min(SITE_PAGE_TABLE_COLUMNS_MAX, Math.max(count, column + widest));
    const nextColumns = [...columns];
    while (nextColumns.length < nextCount) nextColumns.push(emptyTableColumn());
    head?.forEach((label, offset) => {
      const index = column + offset;
      if (index < nextCount)
        nextColumns[index] = { ...nextColumns[index], label: label.slice(0, LABEL_MAX) };
    });
    const nextRows = [...rows];
    pasted.forEach((cells, offset) => {
      const index = startRow + offset;
      if (index >= SITE_PAGE_TABLE_ROWS_MAX) return;
      const current = cellsOf(nextRows[index] ?? emptyTableRow(), SITE_PAGE_TABLE_COLUMNS_MAX);
      cells.forEach((value, cellOffset) => {
        if (column + cellOffset < nextCount) current[column + cellOffset] = value;
      });
      nextRows[index] = rowOf(current);
    });
    onChange({ ...data, columns: nextColumns, rows: nextRows });
  };

  return {
    gridRef,
    setColumn,
    setCell,
    addColumn,
    removeColumn,
    addRow,
    moveRow,
    removeRow: (index: number) => onChange({ ...data, rows: rows.filter((_, i) => i !== index) }),
    onCellKeyDown,
    onCellPaste,
  };
};

export type TableGridActions = ReturnType<typeof useTableGrid>;
