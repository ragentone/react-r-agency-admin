import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import type { HtmlEditorFeatures } from '@core/editor/html/types.ts';
import type { Editor } from '@tiptap/react';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailPlaceholder } from '../types';

/** Short texts: bold, italic, underline and links only. */
const TEXT_FEATURES: HtmlEditorFeatures = {
  preset: 'none',
  history: true,
  bold: true,
  italic: true,
  underline: true,
  link: true,
  clearFormatting: true,
};

/** HTML block: headings, lists, quotes, rule and source view. */
const HTML_FEATURES: HtmlEditorFeatures = {
  preset: 'none',
  history: true,
  heading: true,
  bold: true,
  italic: true,
  underline: true,
  strike: true,
  bulletList: true,
  orderedList: true,
  blockquote: true,
  link: true,
  horizontalRule: true,
  clearFormatting: true,
  source: true,
};

const PlaceholderMenu: React.FC<{
  editor: Editor;
  placeholders: IMailPlaceholder[];
}> = ({ editor, placeholders }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          {t('builder.placeholder')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {placeholders.length === 0 && (
          <DropdownMenuItem disabled>{t('builder.placeholderEmpty')}</DropdownMenuItem>
        )}
        {placeholders.map(item => (
          <DropdownMenuItem
            key={item.name}
            className="flex flex-col items-start gap-0.5"
            onSelect={() => editor.chain().focus().insertContent(`{${item.name}}`).run()}
          >
            <span className="font-mono">{`{${item.name}}`}</span>
            {item.label && <span className="text-xs text-muted-foreground">{item.label}</span>}
            {item.description && (
              <span className="text-xs text-muted-foreground">{item.description}</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

/** Rich text field for a block. Value is HTML; `{name}` placeholders come from the mail file. */
export const MailerRichField: React.FC<{
  id: string;
  mode: 'text' | 'html';
  placeholders: IMailPlaceholder[];
  value: string;
  onChange: (html: string) => void;
}> = ({ id, mode, placeholders, value, onChange }) => (
  <LazyHtmlEditor
    id={id}
    defaultValue={value}
    onChange={onChange}
    features={mode === 'html' ? HTML_FEATURES : TEXT_FEATURES}
    minHeight={mode === 'html' ? 180 : 96}
    toolbarExtras={editor => <PlaceholderMenu editor={editor} placeholders={placeholders} />}
  />
);
