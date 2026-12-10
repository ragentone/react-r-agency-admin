import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { ClipboardPaste, Plus, X } from 'lucide-react';
import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ToggleField } from '../fields/BlockFields';
import {
  type ITableBlockData,
  SITE_PAGE_TABLE_COLUMNS_MAX,
  SITE_PAGE_TABLE_ROWS_MAX,
} from '../types';
import { ICON_BUTTON, LABEL_MAX, parseDelimited, PILL_BUTTON, rowOf } from './table.utils';

export const TableImport: React.FC<{
  data: ITableBlockData;
  onChange: (data: ITableBlockData) => void;
  disabled?: boolean;
}> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const id = useId();
  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState('');
  const [header, setHeader] = useState(true);
  const parsed = parseDelimited(raw);
  const apply = () => {
    const lines = [...parsed];
    const head = header ? (lines.shift() ?? []) : [];
    const width = Math.min(
      SITE_PAGE_TABLE_COLUMNS_MAX,
      Math.max(1, head.length, ...lines.map(cells => cells.length))
    );
    onChange({
      ...data,
      columns: Array.from({ length: width }, (_, index) => ({
        label: (head[index] ?? '').slice(0, LABEL_MAX),
        align: data.columns[index]?.align ?? 'left',
      })),
      rows: lines.slice(0, SITE_PAGE_TABLE_ROWS_MAX).map(rowOf),
    });
    setRaw('');
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={disabled}
        className={PILL_BUTTON}
      >
        <ClipboardPaste className="size-4" aria-hidden="true" />
        {t('blocks.table.import')}
      </button>
    );
  }
  const tooWide = parsed.some(cells => cells.length > SITE_PAGE_TABLE_COLUMNS_MAX);
  const tooLong = parsed.length - (header ? 1 : 0) > SITE_PAGE_TABLE_ROWS_MAX;
  return (
    <div className="space-y-3 rounded-xl border border-border/50 bg-background p-3">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-caption font-bold">
          {t('blocks.table.import')}
        </label>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t('pages.form.cancel')}
          className={ICON_BUTTON}
        >
          <X className="size-4" />
        </button>
      </div>
      <Textarea
        id={id}
        value={raw}
        onChange={e => setRaw(e.target.value)}
        rows={5}
        placeholder={t('blocks.table.importPlaceholder')}
        className="resize-y rounded-xl font-mono text-base sm:text-caption"
        autoFocus
      />
      <ToggleField label={t('blocks.table.importHeader')} value={header} onChange={setHeader} />
      {(tooWide || tooLong) && (
        <p className="text-caption text-warning-foreground">
          {t('blocks.table.importLimit', {
            columns: SITE_PAGE_TABLE_COLUMNS_MAX,
            rows: SITE_PAGE_TABLE_ROWS_MAX,
          })}
        </p>
      )}
      <button
        type="button"
        onClick={apply}
        disabled={!parsed.length}
        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-foreground px-4 text-caption font-bold text-background transition-opacity hover:opacity-85 disabled:opacity-40"
      >
        <Plus className="size-4" aria-hidden="true" />
        {t('blocks.table.importApply', {
          count: Math.max(0, parsed.length - (header ? 1 : 0)),
        })}
      </button>
    </div>
  );
};
