import { AdminSwitch } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IAppAuthFlags, useAppAuthFlags } from '../hooks/use.app.auth.flags';

const ROWS: { key: keyof IAppAuthFlags; label: string }[] = [
  { key: 'allowRegister', label: 'registration.allowRegister' },
  { key: 'allowLoginWithGoogle', label: 'registration.allowGoogle' },
];

/** Top of the `Registrierung` tab: sign-up and Google login on or off. Saves at once. */
export const AdminAuthFlagsSection: React.FC = () => {
  const { t } = useTranslation('admin-user');
  const { loading, saving, error, flags, save } = useAppAuthFlags();
  const [failed, setFailed] = useState(false);

  const toggle = async (key: keyof IAppAuthFlags, value: boolean) => {
    setFailed(false);
    const ok = await save({ [key]: value });
    setFailed(!ok);
  };

  return (
    <div className="flex flex-col border-b border-border/50">
      <p className="px-4 pt-3 text-sm font-medium">{t('registration.signIn')}</p>
      {ROWS.map(row => (
        <AdminSwitch
          key={row.key}
          className="px-4"
          label={t(row.label)}
          checked={flags[row.key]}
          disabled={loading || saving || error}
          onChange={value => void toggle(row.key, value)}
        />
      ))}
      {(error || failed) && (
        <p className="text-destructive px-4 pb-3 text-sm">
          {t(error ? 'registration.error' : 'registration.saveError')}
        </p>
      )}
    </div>
  );
};
