import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { htmlToPlainText } from '@ui/lib/html-to-text';
import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { useIsMobile } from '@ui/shad-cn/hooks/use-media-query.tsx';
import React, { useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminField, type IAdminFieldProps } from './AdminField';
import { AdminHtmlEditorDrawer, type AdminHtmlEditorOptions } from './AdminHtmlEditorDrawer';

export interface IAdminHtmlEditorProps extends IAdminFieldProps, AdminHtmlEditorOptions {
  id?: string;
  value: string;
  onChange: (html: string) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Rich text in the admin frame. Desktop: the editor inline. Small screens: a short text preview
 * with an edit button that opens the editor full height in a drawer.
 */
export const AdminHtmlEditor: React.FC<IAdminHtmlEditorProps> = ({
  id,
  value,
  onChange,
  disabled,
  className,
  label,
  description,
  error,
  required,
  ...options
}) => {
  const { t } = useTranslation('base');
  const generated = useId();
  const editorId = id ?? generated;
  const mobile = useIsMobile();
  const [editing, setEditing] = useState(false);
  const plain = useMemo(() => htmlToPlainText(value), [value]);

  return (
    <AdminField
      id={editorId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      {mobile ? (
        <div
          className={cn(
            'flex flex-col gap-2 rounded-xl border p-3',
            error ? 'border-destructive' : 'border-border/50',
            className
          )}
        >
          <p className={cn('line-clamp-4 min-h-12 text-body', !plain && 'text-muted-foreground')}>
            {plain || t('adminKit.html.empty')}
          </p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={disabled}
            onClick={() => setEditing(true)}
          >
            {t('adminKit.html.edit')}
          </Button>
          <AdminHtmlEditorDrawer
            open={editing}
            onOpenChange={setEditing}
            title={label ?? t('adminKit.html.edit')}
            value={value}
            onSave={onChange}
            {...options}
          />
        </div>
      ) : (
        <LazyHtmlEditor
          id={editorId}
          value={value}
          onChange={onChange}
          editable={!disabled}
          invalid={!!error}
          className={cn('rounded-xl', className)}
          {...options}
        />
      )}
    </AdminField>
  );
};
