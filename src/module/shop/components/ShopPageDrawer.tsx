import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { TextBlockPicker } from '@module/text-blocks/components/TextBlockPicker';
import { useTextBlocks } from '@module/text-blocks/use.text.blocks';
import { AppFormDrawer } from '@ui/patterns/drawer';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { DATE_PLACEHOLDER_KEYS } from '../const';
import type { ShopPagesAdmin } from '../hooks/use.shop.pages';
import type { ShopPageKey } from '../page.api';
import { ShopPlaceholderDropdown } from './ShopPlaceholderDropdown';

/** Shop settings that legal pages can fill in (names as in the shop settings). */
export const SHOP_PAGE_PLACEHOLDERS = [
  'shopName',
  'companyName',
  'ownerName',
  'street',
  'zip',
  'city',
  'email',
  'phone',
  'taxNumber',
  'vatId',
] as const;

/** Text of one mandatory page. Remount (`key`) for a fresh form. */
export const ShopPageDrawer: React.FC<{
  admin: ShopPagesAdmin;
  pageKey: ShopPageKey;
  content: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, pageKey, content, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const { blocks } = useTextBlocks();
  const [html, setHtml] = useState(content);

  const submit = async () => {
    const result = await admin.save(pageKey, html);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('toast.saved'));
    onOpenChange(false);
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(`pages.keys.${pageKey}`)}
      size="full"
      wide
      busy={admin.saving}
      submitLabel={t('save')}
      onSubmit={() => void submit()}
    >
      <LazyHtmlEditor
        id="shop-page-content"
        value={html}
        onChange={setHtml}
        headingLevels={[2, 3, 4]}
        features={{ preset: 'basic', emoji: false }}
        toolbarExtras={editor => (
          <>
            <ShopPlaceholderDropdown
              editor={editor}
              keys={[...DATE_PLACEHOLDER_KEYS, ...SHOP_PAGE_PLACEHOLDERS]}
              hintPrefix="pageEditor.placeholderHints"
            />
            <TextBlockPicker
              blocks={blocks}
              onPick={token => editor.chain().focus().insertContent(token).run()}
            />
          </>
        )}
        minHeight={240}
        maxHeight="100%"
        stickyToolbar
        className="h-full min-h-0 rounded-xl border-border/50"
        contentClassName="[&_.ProseMirror]:min-h-full"
      />
    </AppFormDrawer>
  );
};
