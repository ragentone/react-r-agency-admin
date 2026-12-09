import { AdminButton, AdminInput, AdminSwitch } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useUserTablesSettings } from '../hooks/use.user.tables.settings';

const MAX_LIMIT = 50;

/** `Tabellen` tab: users may create their own tables on/off, and how many per user. */
export const AdminUserTablesView: React.FC = () => {
  const { t } = useTranslation('admin-user');
  const { settings, loading, saving, error, save } = useUserTablesSettings();
  const [draft, setDraft] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const limit = draft ?? String(settings?.maxPerUser ?? '');
  const parsed = Number(limit);
  const limitValid = Number.isInteger(parsed) && parsed >= 1 && parsed <= MAX_LIMIT;

  const toggle = async (enabled: boolean) => {
    setFailed(false);
    setFailed(!(await save({ enabled })));
  };

  const saveLimit = async () => {
    if (!limitValid) return;
    setFailed(false);
    setFailed(!(await save({ maxPerUser: parsed })));
  };

  if (loading) return <p className="text-muted-foreground px-4 py-3 text-sm">…</p>;
  if (error || !settings)
    return <p className="text-destructive px-4 py-3 text-sm">{t('userTables.error')}</p>;

  return (
    <div className="flex flex-col border-b border-border/50">
      <div className="px-4 py-3">
        <AdminSwitch
          label={t('userTables.enabled')}
          checked={settings.enabled}
          disabled={saving}
          onChange={value => void toggle(value)}
        />
      </div>
      <div className="flex flex-col gap-2 px-4 py-3">
        <div className="flex items-end gap-2">
          <AdminInput
            id="ut-max"
            label={t('userTables.maxPerUser')}
            inputMode="numeric"
            value={limit}
            onChange={event => setDraft(event.target.value.replace(/\D/g, ''))}
            className="max-w-28"
          />
          <AdminButton
            disabled={!limitValid || saving || parsed === settings.maxPerUser}
            onClick={() => void saveLimit()}
          >
            {t('userTables.save')}
          </AdminButton>
        </div>
        <p className="text-muted-foreground text-sm">{t('userTables.hint', { max: MAX_LIMIT })}</p>
      </div>
      {failed && <p className="text-destructive px-4 pb-3 text-sm">{t('userTables.saveError')}</p>}
    </div>
  );
};
