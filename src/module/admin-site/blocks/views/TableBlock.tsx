import { cn } from '@ui/lib/utils';
import React, { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { type ITableBlockData, TABLE_CELL_KEYS } from '../types';

/* ---------------------------------------------------------------- table */

const TABLE_ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right tabular-nums' };

const TABLE_ROW = {
  striped: 'even:bg-foreground/[0.035]',
  lines: 'border-t border-border/50 first:border-t-0',
  grid: 'border-t border-border/50 first:border-t-0',
} as const;

/** Rows with content, cells cut to the column count. */
const tableContent = (data: ITableBlockData) => {
  const columns = data.columns.slice(0, TABLE_CELL_KEYS.length);
  const rows = data.rows
    .map(row => TABLE_CELL_KEYS.slice(0, columns.length).map(key => row[key] ?? ''))
    .filter(cells => cells.some(Boolean));
  return { columns, rows, hasHead: columns.some(column => column.label) };
};

/** Phones (`stack`): one card per row, every cell labelled with its column head. */
const TableCards: React.FC<{ data: ITableBlockData }> = ({ data }) => {
  const { columns, rows } = tableContent(data);
  return (
    <ul className="space-y-2.5 sm:hidden">
      {rows.map((cells, rowIndex) => {
        const [first, ...rest] = cells;
        const titled = data.firstColumn;
        const entries = (titled ? rest : cells)
          .map((value, index) => ({ value, column: columns[titled ? index + 1 : index] }))
          .filter(entry => entry.value);
        return (
          <li key={rowIndex} className="rounded-2xl border border-border/50 bg-card p-4">
            {titled && first && <p className="mb-1.5 font-bold text-foreground">{first}</p>}
            <dl className="space-y-1.5">
              {entries.map(({ value, column }, index) => (
                <div key={index} className="flex items-baseline justify-between gap-4">
                  {column?.label && (
                    <dt className="shrink-0 text-caption text-muted-foreground">{column.label}</dt>
                  )}
                  <dd
                    className={cn(
                      'min-w-0 text-body whitespace-pre-line break-words',
                      column?.label ? 'text-right font-medium' : 'text-foreground',
                      column?.align === 'right' && 'tabular-nums'
                    )}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
};

export const TableBlock: React.FC<{ data: ITableBlockData }> = ({ data }) => {
  const { t } = useTranslation('admin-site');
  const { columns, rows, hasHead } = tableContent(data);
  const titleId = useId();
  if (!columns.length || (!rows.length && !hasHead)) return null;
  const variant = data.variant in TABLE_ROW ? data.variant : 'striped';
  const grid = variant === 'grid';
  const stack = data.mobile === 'stack';
  const cell = (index: number) =>
    cn(
      'px-4 py-3 align-top whitespace-pre-line',
      TABLE_ALIGN[columns[index]?.align] ?? TABLE_ALIGN.left,
      grid && 'border-l border-border/50 first:border-l-0'
    );
  return (
    <figure className="m-0">
      {data.title && (
        <h2 id={titleId} className="mb-4 text-title font-bold">
          {data.title}
        </h2>
      )}
      {stack && <TableCards data={data} />}
      <div
        // Scrollable region: reachable + scrollable with the keyboard.
        role="region"
        tabIndex={0}
        aria-labelledby={data.title ? titleId : undefined}
        aria-label={data.title ? undefined : t('blocks.type.table.label')}
        className={cn(
          'overflow-x-auto overscroll-x-contain rounded-2xl border border-border/50 bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
          stack && 'hidden sm:block'
        )}
      >
        <table className="w-full min-w-max border-collapse text-body sm:min-w-full">
          {hasHead && (
            <thead className="bg-foreground/[0.04]">
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={index}
                    scope="col"
                    className={cn(
                      cell(index),
                      'border-b border-border/50 py-2.5 text-caption font-bold text-muted-foreground'
                    )}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((cells, rowIndex) => (
              <tr key={rowIndex} className={TABLE_ROW[variant]}>
                {cells.map((value, index) =>
                  index === 0 && data.firstColumn ? (
                    <th
                      key={index}
                      scope="row"
                      className={cn(cell(index), 'font-semibold text-foreground')}
                    >
                      {value}
                    </th>
                  ) : (
                    <td key={index} className={cn(cell(index), 'text-foreground/85')}>
                      {value}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.caption && (
        <figcaption className="mt-2 text-caption whitespace-pre-line text-muted-foreground">
          {data.caption}
        </figcaption>
      )}
    </figure>
  );
};
