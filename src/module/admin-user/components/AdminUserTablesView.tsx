import { Button } from '@ui/shad-cn/components/button';
import { Input } from '@ui/shad-cn/components/input';
import { Label } from '@ui/shad-cn/components/label';
import { Switch } from '@ui/shad-cn/components/switch';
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
      <label className="flex min-h-11 items-center justify-between gap-3 px-4 py-3">
        <span className="text-sm">{t('userTables.enabled')}</span>
        <Switch
          checked={settings.enabled}
          disabled={saving}
          onCheckedChange={value => void toggle(value)}
        />
      </label>
      <div className="flex flex-col gap-2 px-4 py-3">
        <Label htmlFor="ut-max">{t('userTables.maxPerUser')}</Label>
        <div className="flex gap-2">
          <Input
            id="ut-max"
            inputMode="numeric"
            value={limit}
            onChange={event => setDraft(event.target.value.replace(/\D/g, ''))}
            className="max-w-28 border-border/50"
          />
          <Button
            disabled={!limitValid || saving || parsed === settings.maxPerUser}
            onClick={() => void saveLimit()}
          >
            {t('userTables.save')}
          </Button>
        </div>
        <p className="text-muted-foreground text-sm">{t('userTables.hint', { max: MAX_LIMIT })}</p>
      </div>
      {failed && <p className="text-destructive px-4 pb-3 text-sm">{t('userTables.saveError')}</p>}
    </div>
  );
};
