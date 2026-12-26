import { AppDialog } from '@ui/components/AppDialog.tsx';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Check, ChevronLeft, ChevronRight, ChevronsUpDown } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FlowApi } from '../api';
import { FLOW_ADMIN_PAGE_SIZE, FLOW_MAX_ADMINS } from '../const';
import type { IFlowAdmin } from '../types';

interface IProps {
  id: string;
  label: string;
  hint: string;
  error?: string;
  value: string[];
  onChange: (ids: string[]) => void;
}

/** Recipients of a notification step: admins from a paged, searchable dialog. Empty means all admins. */
export const AdminPicker: React.FC<IProps> = ({ id, label, hint, error, value, onChange }) => {
  const { t } = useTranslation('flow');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<IFlowAdmin[]>([]);
  const [total, setTotal] = useState(0);
  const [names, setNames] = useState<Record<string, string>>({});

  // Names of the saved picks (once per change of the selection).
  const key = value.join(',');
  useEffect(() => {
    if (!key) return;
    void FlowApi.admins({ ids: key.split(',') }).then(result =>
      setNames(prev => ({
        ...prev,
        ...Object.fromEntries((result.admins ?? []).map(a => [a.id, a.alias || a.email])),
      }))
    );
  }, [key]);

  // Page of the dialog, reloaded on search and paging.
  useEffect(() => {
    if (!open) return;
    let alive = true;
    void FlowApi.admins({ search: query, page, pageSize: FLOW_ADMIN_PAGE_SIZE }).then(result => {
      if (!alive) return;
      setRows(result.admins ?? []);
      setTotal(result.total ?? 0);
    });
    return () => {
      alive = false;
    };
  }, [open, query, page]);

  const pageCount = Math.max(1, Math.ceil(total / FLOW_ADMIN_PAGE_SIZE));
  const summary =
    value.length === 0 ? t('step.adminsAll') : value.map(entry => names[entry] ?? entry).join(', ');

  const toggle = (admin: IFlowAdmin) => {
    setNames(prev => ({ ...prev, [admin.id]: admin.alias || admin.email }));
    if (value.includes(admin.id)) {
      onChange(value.filter(entry => entry !== admin.id));
    } else if (value.length < FLOW_MAX_ADMINS) {
      onChange([...value, admin.id]);
    }
  };

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQuery('');
      setPage(1);
    }
  };

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex min-h-12 w-full items-center gap-2 rounded-xl border border-border/50 px-3 py-2 text-left text-base"
      >
        <span
          className={cn('min-w-0 flex-1 truncate', value.length === 0 && 'text-muted-foreground')}
        >
          {summary}
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>
      <FieldDescription>{hint}</FieldDescription>
      <FieldError>{error}</FieldError>

      <AppDialog
        open={open}
        onOpenChange={changeOpen}
        title={label}
        size="lg"
        bodyClassName="flex min-h-0 flex-col gap-3 overflow-hidden p-4"
        footer={
          <div className="flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-md"
              className="rounded-xl border-border/50"
              aria-label={t('page.prev')}
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              {t('page.of', { page, count: pageCount })} ·{' '}
              {t('step.adminsCount', { count: value.length, max: FLOW_MAX_ADMINS })}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon-md"
              className="rounded-xl border-border/50"
              aria-label={t('page.next')}
              disabled={page >= pageCount}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        }
      >
        <Input
          type="search"
          value={query}
          placeholder={t('step.adminSearch')}
          aria-label={t('step.adminSearch')}
          onChange={e => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="h-12 rounded-xl border-border/50 text-base"
        />
        <div
          className="h-80 overflow-y-auto overflow-x-hidden"
          role="listbox"
          aria-multiselectable="true"
        >
          {rows.length === 0 && (
            <p className="px-2 py-3 text-sm text-muted-foreground">{t('step.adminEmpty')}</p>
          )}
          {rows.map(admin => (
            <Button
              key={admin.id}
              type="button"
              role="option"
              aria-selected={value.includes(admin.id)}
              variant="ghost"
              className="h-auto min-h-11 w-full justify-start gap-2 whitespace-normal px-2 py-2 text-left"
              onClick={() => toggle(admin)}
            >
              <Check
                className={cn(
                  'size-4 shrink-0',
                  value.includes(admin.id) ? 'opacity-100' : 'opacity-0'
                )}
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="block font-medium">{admin.alias || admin.email}</span>
                <span className="block text-xs text-muted-foreground">{admin.email}</span>
              </span>
            </Button>
          ))}
        </div>
      </AppDialog>
    </Field>
  );
};
