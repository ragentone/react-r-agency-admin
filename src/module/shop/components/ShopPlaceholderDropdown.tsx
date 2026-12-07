import { HtmlEditorToolbarButton } from '@core/editor/html/components/HtmlEditorToolbarButton';
import type { Editor } from '@tiptap/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Variable } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Toolbar button of the mail, flow and page editors: a searchable menu of placeholders, inserted at the cursor. */
export const ShopPlaceholderDropdown: React.FC<{
  editor: Editor;
  keys: readonly string[];
  /** Translation key prefix of the hints, one per placeholder name. */
  hintPrefix?: string;
}> = ({ editor, keys, hintPrefix = 'flows.placeholderHints' }) => {
  const { t } = useTranslation('shop');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const shown = keys.filter(
    name =>
      !q || name.toLowerCase().includes(q) || t(`${hintPrefix}.${name}`).toLowerCase().includes(q)
  );

  const insert = (name: string) => {
    editor.chain().focus().insertContent(`{${name}}`).run();
    setOpen(false);
  };

  return (
    <DropdownMenu
      open={open}
      onOpenChange={next => {
        setOpen(next);
        if (!next) setQuery('');
      }}
    >
      <DropdownMenuTrigger asChild>
        <HtmlEditorToolbarButton label={t('flows.placeholders')}>
          <Variable className="size-4" />
        </HtmlEditorToolbarButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-64 border-border/50 p-0"
        onOpenAutoFocus={event => {
          event.preventDefault();
          event.currentTarget.querySelector('input')?.focus();
        }}
      >
        <div className="border-b border-border/50 p-2">
          <Input
            type="search"
            value={query}
            placeholder={t('flows.placeholderSearch')}
            aria-label={t('flows.placeholderSearch')}
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              // Keep menu typeahead and arrow navigation out of the search field; Escape still closes.
              if (event.key !== 'Escape') event.stopPropagation();
              if (event.key === 'Enter' && shown[0]) {
                event.preventDefault();
                insert(shown[0]);
              }
            }}
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-1">
          {shown.length === 0 && (
            <p className="px-2 py-3 text-caption text-muted-foreground">
              {t('flows.placeholderEmpty')}
            </p>
          )}
          {shown.map(name => (
            <DropdownMenuItem key={name} onSelect={() => insert(name)} className="gap-2">
              <span className="font-mono">{`{${name}}`}</span>
              <span className="truncate text-muted-foreground">{t(`${hintPrefix}.${name}`)}</span>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
