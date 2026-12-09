import { AdminCheckBox, AdminDetailDrawer, AdminInput } from '@ui/admin-kit';
import { Alert, AlertDescription, AlertTitle } from '@ui/shad-cn/components/alert.tsx';
import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { usePluginCreate } from '../hooks/use-plugin-create';
import type { PluginScope } from '../types';
import { PluginScopeCheckboxes } from './PluginScopeCheckboxes';

interface IPluginCreateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (pluginId: string) => void;
}

const ERROR_KEYS = ['invalid_manifest', 'exists', 'not_authorized'] as const;
const DEFAULT_SCOPE: PluginScope[] = ['frontend'];

/** Form for a new development plugin: name and the scope it runs in. The id is derived from the name. */
export const PluginCreateDrawer: React.FC<IPluginCreateDrawerProps> = ({
  open,
  onOpenChange,
  onCreated,
}) => {
  const { t } = useTranslation('admin-plugins');
  const nameId = useId();
  const [name, setName] = useState('');
  const [scope, setScope] = useState<PluginScope[]>(DEFAULT_SCOPE);
  const [scopeProtected, setScopeProtected] = useState(false);
  const { busy, result, create, reset } = usePluginCreate(() => undefined);

  const valid = name.trim().length > 0 && scope.length > 0;

  const close = (next: boolean) => {
    if (busy) return;
    if (!next) {
      setName('');
      setScope(DEFAULT_SCOPE);
      setScopeProtected(false);
      reset();
    }
    onOpenChange(next);
  };

  const submit = async () => {
    if (!valid) return;
    const response = await create({ name: name.trim(), scope, scopeProtected });
    if (response.success) {
      onCreated(response.plugin?.pluginId ?? '');
      close(false);
    }
  };

  const errorKey =
    result?.error && (ERROR_KEYS as readonly string[]).includes(result.error)
      ? result.error
      : 'unknown';

  return (
    <AdminDetailDrawer
      open={open}
      onOpenChange={close}
      title={t('plugins.create.title')}
      description={t('plugins.create.description')}
      loaded={true}
      narrow
      onSave={submit}
      dirty={name.trim().length > 0}
      valid={valid}
      busy={busy}
      saveLabel={busy ? t('plugins.create.busy') : t('plugins.create.submit')}
    >
      <div className="flex flex-col gap-4">
        <AdminInput
          id={nameId}
          label={t('plugins.create.nameLabel')}
          description={t('plugins.create.idHint')}
          value={name}
          disabled={busy}
          onChange={event => setName(event.target.value)}
        />
        <PluginScopeCheckboxes value={scope} onChange={setScope} disabled={busy} />
        <AdminCheckBox
          checked={scopeProtected}
          onChange={setScopeProtected}
          disabled={busy}
          label={t('plugins.create.scopeProtected.label')}
          description={t('plugins.create.scopeProtected.hint')}
        />
        {result && !result.success && (
          <Alert variant="destructive">
            <AlertTitle>{t(`plugins.create.errors.${errorKey}`)}</AlertTitle>
            {result.errors && result.errors.length > 0 && (
              <AlertDescription>
                <ul className="list-disc pl-4">
                  {result.errors.map(message => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
              </AlertDescription>
            )}
          </Alert>
        )}
      </div>
    </AdminDetailDrawer>
  );
};
