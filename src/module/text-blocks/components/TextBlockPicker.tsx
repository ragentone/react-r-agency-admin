import { HtmlEditorToolbarButton } from '@core/editor/html/components/HtmlEditorToolbarButton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Braces } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { ITextBlockItem } from '../types';

/** The token that puts the text of a block into another block. */
export const textBlockToken = (key: string): string => `{{i18n:${key}}}`;

/**
 * Searchable menu of text blocks. A pick hands its token to `onPick`. Used as a toolbar button in
 * the HTML editor and next to the plain text fields. `exclude` hides the block being edited.
 */
export const TextBlockPicker: React.FC<{
  blocks: ITextBlockItem[];
  exclude?: string | null;
  onPick: (token: string) => void;
}> = ({ blocks, exclude, onPick }) => {
  const { t } = useTranslation('text-blocks');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const shown = blocks.filter(
    block =>
      block.key !== exclude &&
      (!q || block.key.includes(q) || block.title.toLowerCase().includes(q))
  );

  const pick = (key: string) => {
    onPick(textBlockToken(key));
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
        <HtmlEditorToolbarButton label={t('picker.label')}>
          <Braces className="size-4" />
        </HtmlEditorToolbarButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-72 border-border/50 p-0"
        onOpenAutoFocus={event => {
          event.preventDefault();
          event.currentTarget.querySelector('input')?.focus();
        }}
      >
        <div className="border-b border-border/50 p-2">
          <Input
            type="search"
            value={query}
            placeholder={t('picker.search')}
            aria-label={t('picker.search')}
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key !== 'Escape') event.stopPropagation();
              if (event.key === 'Enter' && shown[0]) {
                event.preventDefault();
                pick(shown[0].key);
              }
            }}
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-1">
          {shown.length === 0 && (
            <p className="px-2 py-3 text-caption text-muted-foreground">{t('picker.empty')}</p>
          )}
          {shown.map(block => (
            <DropdownMenuItem
              key={block.key}
              onSelect={() => pick(block.key)}
              className="flex-col items-start gap-0"
            >
              <span className="font-mono text-caption">{block.key}</span>
              <span className="truncate text-muted-foreground">{block.title}</span>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
