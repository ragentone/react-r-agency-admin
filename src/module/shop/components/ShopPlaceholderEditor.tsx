import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import type { HtmlEditorHandle } from '@core/editor/html/types.ts';
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { insertPlaceholder, type IPlaceholderMenu, ShopPlaceholder } from './flow.placeholder';
import { ShopPlaceholderMenu } from './ShopPlaceholderMenu';

const isHtml = (value: string) => /<\/?(p|br|strong|b|em|i|u|s|mark|span|a|ul|ol|li|h[1-3]|blockquote|hr)\b/i.test(value);

/** Plain text saved before the editor existed: one paragraph per line. */
const toHtml = (value: string) =>
  value
    .split(/\r?\n/)
    .map(line => `<p>${line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
    .join('');

/** HTML editor for mail texts. Type `{` to insert a placeholder. Stores HTML. */
export const ShopPlaceholderEditor = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) => {
  const { t } = useTranslation('shop');
  const handle = useRef<HtmlEditorHandle>(null);
  const [menu, setMenu] = useState<IPlaceholderMenu | null>(null);
  const extensions = useMemo(() => [ShopPlaceholder.configure({ onMenu: setMenu })], []);

  const pick = (name: string) => {
    const view = handle.current?.editor?.view;
    if (view && menu) insertPlaceholder(view, menu, name);
  };

  return (
    <>
      <LazyHtmlEditor
        ref={handle}
        value={!value || isHtml(value) ? value : toHtml(value)}
        onChange={onChange}
        extensions={extensions}
        placeholder={t('flows.editorPlaceholder')}
        features={{ preset: 'basic', emoji: false }}
        minHeight={160}
        className="rounded-md"
      />
      <ShopPlaceholderMenu menu={menu} onPick={pick} />
    </>
  );
};
