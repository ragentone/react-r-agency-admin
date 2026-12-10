import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IFieldProps, LABEL } from './field.shared';

/** List of sub items (cards, questions): add, remove, move. */
export const ItemsField = <T,>({
  label,
  items,
  onChange,
  create,
  max,
  title,
  addLabel,
  render,
  disabled,
}: IFieldProps & {
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  max: number;
  title: (item: T, index: number) => string;
  addLabel: string;
  render: (item: T, update: (item: T) => void) => React.ReactNode;
}) => {
  const { t } = useTranslation('admin-site');
  const set = (index: number, item: T) =>
    onChange(items.map((current, i) => (i === index ? item : current)));
  const move = (index: number, delta: number) => {
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(index + delta, 0, item);
    onChange(next);
  };
  return (
    <div>
      <p className={LABEL}>
        <span>{label}</span>
        <span className="text-caption font-normal text-muted-foreground tabular-nums">
          {items.length} / {max}
        </span>
      </p>
      <ol className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="rounded-xl border border-border/50 bg-background">
            <div className="flex items-center gap-1 border-b border-border/50 py-1 pr-1 pl-3">
              <span className="min-w-0 flex-1 truncate text-caption font-semibold text-muted-foreground">
                {index + 1}. {title(item, index)}
              </span>
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={disabled || index === 0}
                aria-label={t('blocks.action.up')}
                className="grid size-8 place-items-center rounded-full hover:bg-foreground/10 disabled:opacity-30"
              >
                <ArrowUp className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={disabled || index === items.length - 1}
                aria-label={t('blocks.action.down')}
                className="grid size-8 place-items-center rounded-full hover:bg-foreground/10 disabled:opacity-30"
              >
                <ArrowDown className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                disabled={disabled}
                aria-label={t('blocks.action.removeItem')}
                className="grid size-8 place-items-center rounded-full text-destructive hover:bg-destructive/10 disabled:opacity-30"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
            <div className="space-y-4 p-3">{render(item, next => set(index, next))}</div>
          </li>
        ))}
      </ol>
      {items.length < max && (
        <button
          type="button"
          onClick={() => onChange([...items, create()])}
          disabled={disabled}
          className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-border/50 text-caption font-bold text-muted-foreground hover:text-foreground disabled:opacity-50"
        >
          <Plus className="size-4" aria-hidden="true" />
          {addLabel}
        </button>
      )}
    </div>
  );
};
