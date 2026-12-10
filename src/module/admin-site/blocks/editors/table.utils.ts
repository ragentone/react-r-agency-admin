import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';

import { emptyTableRow, type ITableRow, TABLE_CELL_KEYS } from '../types';

export const CELL_MAX = 300;
export const LABEL_MAX = 80;

export const ALIGN_NEXT = { left: 'center', center: 'right', right: 'left' } as const;
export const ALIGN_ICON = { left: AlignLeft, center: AlignCenter, right: AlignRight } as const;

export const ICON_BUTTON =
  'grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground disabled:pointer-events-none disabled:opacity-30';
export const PILL_BUTTON =
  'inline-flex h-9 items-center gap-1.5 rounded-full border border-border/50 px-3.5 text-caption font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40';
export const CELL_INPUT =
  'h-10 w-full min-w-[8.5rem] rounded-lg border border-transparent bg-transparent px-2.5 text-base outline-none transition-colors placeholder:text-muted-foreground/50 hover:border-border/50 focus:border-foreground/40 focus:bg-background sm:text-body disabled:opacity-60';

/**
 * Delimited text (Excel / Google Sheets copy = tabs, CSV = `;` or `,`) → rows of cells.
 * Handles quoted cells with line breaks and `""` escapes.
 */
export const parseDelimited = (raw: string): string[][] => {
  const input = raw.replace(/\r\n?/g, '\n').replace(/\n+$/, '');
  if (!input.trim()) return [];
  const firstLine = input.split('\n', 1)[0];
  const delimiter = firstLine.includes('\t') ? '\t' : firstLine.includes(';') ? ';' : ',';
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell === '') {
      quoted = true;
    } else if (char === delimiter) {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }
  row.push(cell);
  rows.push(row);
  return rows.map(cells => cells.map(value => value.trim()));
};

/** Cells of a row as array (length = column count). */
export const cellsOf = (row: ITableRow, count: number) =>
  TABLE_CELL_KEYS.slice(0, count).map(key => row[key] ?? '');

/** Array of cells → row object (missing cells empty). */
export const rowOf = (cells: string[]): ITableRow => {
  const row = emptyTableRow();
  TABLE_CELL_KEYS.forEach((key, index) => {
    row[key] = (cells[index] ?? '').slice(0, CELL_MAX);
  });
  return row;
};

/** Inline grid: column heads + cells, rows / columns added, moved and removed in place. */
