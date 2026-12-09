import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { ShopPlaceholderDropdown } from '@module/shop/components/ShopPlaceholderDropdown';
import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React from 'react';

const isHtml = (value: string) =>
  /<\/?(p|br|strong|b|em|i|u|s|mark|span|a|ul|ol|li|h[1-3]|blockquote|hr)\b/i.test(value);

/** Plain text saved before the editor existed: one paragraph per line. */
const toHtml = (value: string) =>
  value
    .split(/\r?\n/)
    .map(
      line => `<p>${line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`
    )
    .join('');

interface IProps {
  id: string;
  label: string;
  hint: string;
  value: string;
  error?: string;
  /** Placeholders of the chosen trigger, offered in the toolbar. */
  placeholders: string[];
  onChange: (html: string) => void;
}

/** Mail text as HTML. Stores HTML; plain text from older steps is converted. */
export const FlowMailBody: React.FC<IProps> = ({
  id,
  label,
  hint,
  value,
  error,
  placeholders,
  onChange,
}) => (
  <Field className="gap-1.5" data-invalid={Boolean(error)}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <LazyHtmlEditor
      value={!value || isHtml(value) ? value : toHtml(value)}
      onChange={onChange}
      toolbarExtras={editor => <ShopPlaceholderDropdown editor={editor} keys={placeholders} />}
      features={{ preset: 'basic', emoji: false }}
      minHeight={160}
      className="rounded-md"
    />
    <p className="text-xs text-muted-foreground">{hint}</p>
    <FieldError>{error}</FieldError>
  </Field>
);
