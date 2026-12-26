import { HtmlEditorToolbarButton } from '@core/editor/html/components/HtmlEditorToolbarButton';
import type { Editor } from '@tiptap/react';
import { AppDialog } from '@ui/components/AppDialog.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Table, TableBody, TableCell, TableRow } from '@ui/shad-cn/components/table.tsx';
import { Variable } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Toolbar button of the flow mail editor: a searchable dialog of placeholders, inserted at the cursor. */
export const FlowPlaceholderDropdown: React.FC<{
  editor: Editor;
  keys: readonly string[];
}> = ({ editor, keys }) => {
  const { t } = useTranslation('flow');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  /** A trigger may bring a placeholder without a hint yet. */
  const hint = (name: string) => t(`placeholder.hints.${name}`, { defaultValue: '' });

  const q = query.trim().toLowerCase();
  const shown = keys.filter(
    name =>
      !q || name.toLowerCase().includes(q) || hint(name).toLowerCase().includes(q)
  );

  const insert = (name: string) => {
    editor.chain().focus().insertContent(`{${name}}`).run();
    setOpen(false);
  };

  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery('');
  };

  return (
    <>
      <HtmlEditorToolbarButton label={t('placeholder.title')} onClick={() => setOpen(true)}>
        <Variable className="size-4" />
      </HtmlEditorToolbarButton>
      <AppDialog
        open={open}
        onOpenChange={changeOpen}
        title={t('placeholder.title')}
        size="lg"
        bodyClassName="flex min-h-0 flex-col gap-3 overflow-hidden p-4"
      >
        <div className="flex flex-col gap-3">
          <Input
            type="search"
            value={query}
            placeholder={t('placeholder.search')}
            aria-label={t('placeholder.search')}
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter' && shown[0]) {
                event.preventDefault();
                insert(shown[0]);
              }
            }}
            className="h-9 rounded-xl border-border/50 text-sm"
          />
          <div className="h-[340px] overflow-x-hidden overflow-y-auto">
            {shown.length === 0 && (
              <p className="px-2 py-3 text-caption text-muted-foreground">
                {t('placeholder.empty')}
              </p>
            )}
            <Table className="table-fixed">
              <TableBody>
                {shown.map(name => (
                  <TableRow key={name} className="cursor-pointer" onClick={() => insert(name)}>
                    <TableCell className="truncate font-mono text-caption">{`{${name}}`}</TableCell>
                    <TableCell className="truncate text-muted-foreground">
                      {hint(name)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </AppDialog>
    </>
  );
};
