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

import { MAIL_PLACEHOLDERS } from './mailer-blocks';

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

const PlaceholderMenu: React.FC<{ editor: Editor; label: string }> = ({ editor, label }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button type="button" variant="outline" size="sm">
        {label}
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      {MAIL_PLACEHOLDERS.map(name => (
        <DropdownMenuItem
          key={name}
          onSelect={() => editor.chain().focus().insertContent(`{${name}}`).run()}
        >
          {`{${name}}`}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

/** Rich text field for a block. Value is HTML; `{name}` placeholders are inserted from the menu. */
export const MailerRichField: React.FC<{
  id: string;
  mode: 'text' | 'html';
  value: string;
  onChange: (html: string) => void;
}> = ({ id, mode, value, onChange }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <LazyHtmlEditor
      id={id}
      defaultValue={value}
      onChange={onChange}
      features={mode === 'html' ? HTML_FEATURES : TEXT_FEATURES}
      minHeight={mode === 'html' ? 180 : 96}
      toolbarExtras={editor => <PlaceholderMenu editor={editor} label={t('builder.placeholder')} />}
    />
  );
};
