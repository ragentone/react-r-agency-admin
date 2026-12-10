import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import type { HtmlEditorProps } from '@core/editor/html/types';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminDetailDrawer } from '../detail/AdminDetailDrawer';

export type AdminHtmlEditorOptions = Pick<
  HtmlEditorProps,
  'features' | 'headingLevels' | 'toolbarExtras' | 'placeholder' | 'maxLength' | 'maxLengthMode'
>;

interface IAdminHtmlEditorDrawerProps extends AdminHtmlEditorOptions {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  value: string;
  /** Receives the draft when the user saves. */
  onSave: (html: string) => void;
}

/** Full-height editor for small screens. The draft starts from the stored value each time it opens. */
export const AdminHtmlEditorDrawer: React.FC<IAdminHtmlEditorDrawerProps> = ({
  open,
  onOpenChange,
  title,
  value,
  onSave,
  ...options
}) => {
  const { t } = useTranslation('base');
  const [draft, setDraft] = useState(value);
  const [wasOpen, setWasOpen] = useState(open);
  // Reset the draft when the drawer opens (adjusting state during render, no extra effect pass).
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) setDraft(value);
  }

  return (
    <AdminDetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      loaded
      dirty={draft !== value}
      saveLabel={t('adminKit.save')}
      onSave={() => {
        onSave(draft);
        onOpenChange(false);
      }}
    >
      <div className="flex flex-col px-4 py-3">
        <LazyHtmlEditor
          value={draft}
          onChange={setDraft}
          minHeight="55dvh"
          className="rounded-xl"
          {...options}
        />
      </div>
    </AdminDetailDrawer>
  );
};
