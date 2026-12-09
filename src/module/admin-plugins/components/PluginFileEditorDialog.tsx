import { AdminCodeMirrorDrawer } from '@ui/admin-kit';
import { Alert, AlertDescription, AlertTitle } from '@ui/shad-cn/components/alert.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PluginApi } from '../api';
import { languageOfPath } from '../code.language';

interface IPluginFileEditorDialogProps {
  pluginId: string;
  pluginName: string;
  /** File to edit; `null` = drawer closed. */
  path: string | null;
  onClose: () => void;
}

/**
 * Editor for one project file, as full-height drawer. Save with the button or Ctrl/Cmd+S.
 * Unsaved changes block closing. Changes take effect after „Neu deployen“.
 */
export const PluginFileEditorDialog: React.FC<IPluginFileEditorDialogProps> = ({
  pluginId,
  pluginName,
  path,
  onClose,
}) => {
  const { t } = useTranslation('admin-plugins');

  const [loadedPath, setLoadedPath] = useState<string | null>(null);
  const [loadFailure, setLoadFailure] = useState<{ path: string; error: string } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [original, setOriginal] = useState('');
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<{ error: string; errors: string[] } | null>(null);
  // Derived, so the effect below only sets state inside its async callback.
  const loading = path !== null && loadedPath !== path && loadFailure?.path !== path;
  const loadError = path !== null && loadFailure?.path === path ? loadFailure.error : null;
  const dirty = path !== null && !loading && draft !== original;

  useEffect(() => {
    if (path === null) return;
    let active = true;
    void PluginApi.readFile(pluginId, path).then(result => {
      if (!active) return;
      if (result.success) {
        setOriginal(result.content ?? '');
        setDraft(result.content ?? '');
        setLoadedPath(path);
        setLoadFailure(null);
        setSaveError(null);
      } else {
        setLoadFailure({ path, error: result.error ?? 'unknown' });
      }
    });
    return () => {
      active = false;
    };
  }, [pluginId, path, attempt]);

  const close = (open: boolean) => {
    if (open) return;
    setLoadedPath(null);
    onClose();
  };

  const save = async () => {
    if (path === null || !dirty || saving) return;
    setSaving(true);
    setSaveError(null);
    const result = await PluginApi.writeFile(pluginId, path, draft);
    setSaving(false);
    if (result.success) {
      setOriginal(draft);
      toast.success(t('plugins.code.saved', { path }));
    } else {
      setSaveError({ error: result.error ?? 'unknown', errors: result.errors ?? [] });
    }
  };

  const errorText = (code: string) =>
    t(`plugins.code.errors.${code}`, { defaultValue: t('plugins.code.errors.unknown') });

  return (
    <AdminCodeMirrorDrawer
      open={path !== null}
      onOpenChange={close}
      title={path ?? ''}
      description={pluginName}
      loaded={path !== null && !loading && !loadError}
      error={loadError ? errorText(loadError) : null}
      onRetry={() => {
        setLoadFailure(null);
        setAttempt(n => n + 1);
      }}
      value={draft}
      onChange={setDraft}
      extensions={path !== null ? languageOfPath(path) : []}
      readOnly={saving}
      dirty={dirty}
      busy={saving}
      onSave={save}
      onDiscard={() => {
        setDraft(original);
        setSaveError(null);
      }}
      notice={
        saveError && (
          <Alert variant="destructive">
            <AlertTitle>{errorText(saveError.error)}</AlertTitle>
            {saveError.errors.length > 0 && (
              <AlertDescription>
                <ul className="list-disc pl-4">
                  {saveError.errors.map(message => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
              </AlertDescription>
            )}
          </Alert>
        )
      }
    />
  );
};
