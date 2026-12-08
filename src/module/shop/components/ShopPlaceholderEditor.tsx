import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { TextBlockPicker } from '@module/text-blocks/components/TextBlockPicker';
import { useTextBlocks } from '@module/text-blocks/use.text.blocks';
import { useTranslation } from 'react-i18next';

import { PLACEHOLDER_KEYS } from '../const';
import { ShopPlaceholderDropdown } from './ShopPlaceholderDropdown';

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

/** HTML editor for mail and flow texts. Placeholders and text blocks come from the toolbar. Stores HTML. */
export const ShopPlaceholderEditor = ({
  value,
  onChange,
  keys = PLACEHOLDER_KEYS,
}: {
  value: string;
  onChange: (html: string) => void;
  /** Placeholders the menu offers; default: the flow placeholders. */
  keys?: readonly string[];
}) => {
  const { t } = useTranslation('shop');
  const { blocks } = useTextBlocks();
  return (
    <LazyHtmlEditor
      value={!value || isHtml(value) ? value : toHtml(value)}
      onChange={onChange}
      toolbarExtras={editor => (
        <>
          <ShopPlaceholderDropdown editor={editor} keys={keys} />
          <TextBlockPicker
            blocks={blocks}
            onPick={token => editor.chain().focus().insertContent(token).run()}
          />
        </>
      )}
      placeholder={t('flows.editorPlaceholder')}
      features={{ preset: 'basic', emoji: false }}
      minHeight={160}
      className="rounded-md"
    />
  );
};
