import { AppDialog } from '@ui/components/AppDialog.tsx';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import { Check, ChevronsUpDown } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IFlowTrigger } from '../types';
import { triggerLabel, triggerName } from '../utils';

interface IProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  triggers: IFlowTrigger[];
  onChange: (event: string) => void;
}

/** Single choice of the registered triggers: a table with search in a dialog. */
export const FlowTriggerPicker: React.FC<IProps> = ({
  id,
  label,
  value,
  error,
  triggers,
  onChange,
}) => {
  const { t, i18n } = useTranslation('flow');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const current = triggers.find(item => item.event === value);

  const q = query.trim().toLowerCase();
  const shown = triggers.filter(
    item =>
      !q || item.event.includes(q) || triggerLabel(item, i18n.language).toLowerCase().includes(q)
  );

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery('');
  };

  const pick = (event: string) => {
    onChange(event);
    changeOpen(false);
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
        <span className={cn('min-w-0 flex-1 truncate', !current && 'text-muted-foreground')}>
          {current ? triggerLabel(current, i18n.language) : t('form.triggerPick')}
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>

      <FieldError>{error}</FieldError>
      <AppDialog
        open={open}
        onOpenChange={changeOpen}
        title={label}
        size="lg"
        bodyClassName="flex flex-col gap-3 p-4"
      >
        <Input
          type="search"
          value={query}
          placeholder={t('form.triggerSearch')}
          aria-label={t('form.triggerSearch')}
          onChange={e => setQuery(e.target.value)}
          className="h-12 rounded-xl border-border/50 text-base"
        />
        <div className="max-h-80 overflow-auto rounded-xl border border-border/50">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead>{t('form.triggerSource')}</TableHead>
                <TableHead>{t('form.triggerName')}</TableHead>
                <TableHead className="hidden sm:table-cell">{t('form.triggerEvent')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map(item => (
                <TableRow
                  key={item.event}
                  data-state={item.event === value ? 'selected' : undefined}
                  className="border-border/50"
                >
                  <TableCell className="whitespace-normal">{item.source}</TableCell>
                  <TableCell className="whitespace-normal p-0">
                    <Button
                      type="button"
                      variant="ghost"
                      aria-pressed={item.event === value}
                      className="h-auto min-h-11 w-full justify-start gap-2 whitespace-normal rounded-none px-2 py-2 text-left font-medium"
                      onClick={() => pick(item.event)}
                    >
                      <Check
                        className={cn(
                          'size-4 shrink-0',
                          item.event === value ? 'opacity-100' : 'opacity-0'
                        )}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">
                        {triggerName(item, i18n.language)}
                      </span>
                    </Button>
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                    {item.event}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {shown.length === 0 && (
            <p className="px-2 py-3 text-sm text-muted-foreground">{t('form.triggerEmpty')}</p>
          )}
        </div>
      </AppDialog>
    </Field>
  );
};
