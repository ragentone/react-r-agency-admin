import { cn } from '@ui/lib/utils';
import { AppDrawer } from '@ui/patterns';
import { X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { ADMIN_CODE_DRAWER } from '../const';
import { useAdminDrawerSide } from '../detail/use-admin-drawer-side';
import { AdminButton } from '../form/AdminButton';
import { AdminLoadState } from '../list/AdminLoadState';
import { AdminCodeMirrorEditor, type IAdminCodeMirrorEditorProps } from './AdminCodeMirrorEditor';

export interface IAdminCodeMirrorDrawerProps extends Pick<
  IAdminCodeMirrorEditorProps,
  'value' | 'onChange' | 'extensions' | 'readOnly'
> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Bold heading, e.g. the file name. */
  title: string;
  /** Small line under the title, e.g. the path. */
  description?: string;
  /** Content is loaded; until then a skeleton (or the error) is shown. */
  loaded: boolean;
  /** Already translated load error; shows the retry button. */
  error?: string | null;
  onRetry?: () => void;
  /** Unsaved changes: closing is blocked until saved or discarded. */
  dirty: boolean;
  busy?: boolean;
  onSave?: () => void | Promise<void>;
  onDiscard?: () => void;
  /** Message or alert between the header and the editor, e.g. save errors. */
  notice?: React.ReactNode;
  className?: string;
}

/**
 * Full-height drawer with a code editor. Header: title, actions (discard, save, close).
 * Ctrl/Cmd+S saves. Closing with unsaved changes shows a warning instead of closing.
 */
export const AdminCodeMirrorDrawer: React.FC<IAdminCodeMirrorDrawerProps> = ({
  open,
  onOpenChange,
  title,
  description,
  loaded,
  error = null,
  onRetry,
  value,
  onChange,
  extensions,
  readOnly = false,
  dirty,
  busy = false,
  onSave,
  onDiscard,
  notice,
  className,
}) => {
  const { t } = useTranslation('base');

  const requestOpen = (next: boolean) => {
    if (!next && dirty) {
      toast.warning(t('adminKit.unsaved'));
      return;
    }
    onOpenChange(next);
  };

  const side = useAdminDrawerSide();
  const save = () => {
    if (dirty && !busy && onSave) void onSave();
  };

  return (
    <AppDrawer
      open={open}
      onOpenChange={requestOpen}
      title={title}
      description={description}
      direction={side}
      hideHeader={true}
      locked={busy}
      contentProps={{ className: 'p-0', ...(side === 'right' ? ADMIN_CODE_DRAWER : {}) }}
    >
      <div
        className={cn('flex h-full flex-col gap-3 px-4 pb-4', className)}
        onKeyDown={event => {
          if (event.key === 's' && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            save();
          }
        }}
      >
        <div className="flex items-center gap-2 pt-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">{title}</p>
            {description && (
              <p className="truncate text-caption text-muted-foreground">{description}</p>
            )}
          </div>
          {onDiscard && (
            <AdminButton size="sm" disabled={!dirty || busy} onClick={onDiscard}>
              {t('adminKit.discard')}
            </AdminButton>
          )}
          {onSave && (
            <AdminButton size="sm" disabled={!dirty || busy} loading={busy} onClick={save}>
              {busy ? t('adminKit.saving') : t('adminKit.save')}
            </AdminButton>
          )}
          <AdminButton
            size="icon-md"
            variant="ghost"
            aria-label={t('adminKit.close')}
            onClick={() => requestOpen(false)}
          >
            <X />
          </AdminButton>
        </div>

        {notice}

        {loaded ? (
          <AdminCodeMirrorEditor
            value={value}
            onChange={onChange}
            extensions={extensions}
            readOnly={readOnly || busy}
          />
        ) : (
          <AdminLoadState error={error} onRetry={onRetry ?? (() => undefined)} />
        )}
      </div>
    </AppDrawer>
  );
};
