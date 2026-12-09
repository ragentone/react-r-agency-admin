import { AdminDetailDrawer, AdminInput, AdminSwitch } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IAdminUserCreateValues, useAdminTaken } from '../hooks';
import { AdminPasswordFields } from './AdminPasswordFields';

const EMPTY: IAdminUserCreateValues = { alias: '', email: '', password: '', confirmed: true };
const ALIAS = /^[A-Za-z0-9_]{3,16}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface IAdminUserCreateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  saving: boolean;
  /** Returns an error translation key, or null on success. */
  onSubmit: (values: IAdminUserCreateValues) => Promise<string | null>;
}

/** New admin account: alias, e-mail, password (the admin hands the password over himself). */
export const AdminUserCreateDrawer: React.FC<IAdminUserCreateDrawerProps> = ({
  open,
  onOpenChange,
  saving,
  onSubmit,
}) => {
  const { t } = useTranslation('admin-user');
  const [values, setValues] = useState<IAdminUserCreateValues>(EMPTY);
  const [repeat, setRepeat] = useState('');
  const { taken, checking, check, clear, reset } = useAdminTaken();
  const [touched, setTouched] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [wasOpen, setWasOpen] = useState(false);

  // Fresh form whenever the drawer opens – adjusted during render.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setValues(EMPTY);
      setRepeat('');
      reset();
      setTouched(false);
      setServerError(null);
    }
  }

  const set = (key: 'alias' | 'email' | 'password', value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
    setServerError(null);
    if (key !== 'password') clear(key);
  };

  const errors = {
    alias: !ALIAS.test(values.alias.trim())
      ? t('users.create.aliasHint')
      : taken.alias
        ? t('error.aliasExists')
        : null,
    email: !EMAIL.test(values.email.trim())
      ? t('error.emailInvalid')
      : taken.email
        ? t('error.emailExists')
        : null,
    password:
      values.password.length >= 8 &&
      values.password.length <= 64 &&
      /[A-Za-z]/.test(values.password) &&
      /\d/.test(values.password)
        ? null
        : t('users.create.passwordHint'),
  };
  const repeatError = repeat === values.password ? null : t('users.create.passwordMismatch');
  const invalid = Boolean(errors.alias || errors.email || errors.password || repeatError);

  const submit = async () => {
    setTouched(true);
    if (invalid || saving || checking.alias || checking.email) return;
    const error = await onSubmit({
      alias: values.alias.trim(),
      email: values.email.trim(),
      password: values.password,
      confirmed: values.confirmed,
    });
    if (error) setServerError(error);
    else onOpenChange(false);
  };

  /** Leaving the field: valid format → is it taken already? */
  const blur = (key: 'alias' | 'email') => {
    const value = values[key].trim();
    if (!(key === 'alias' ? ALIAS : EMAIL).test(value)) return;
    void check(key, key === 'email' ? value.toLowerCase() : value);
  };

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={onOpenChange}
      title={t('users.create.title')}
      description={t('users.create.description')}
      loaded
      busy={saving}
      dirty={Boolean(values.alias || values.email || values.password)}
      valid={!invalid}
      onSave={() => void submit()}
      saveLabel={t('users.create.submit')}
    >
      <div className="flex flex-col gap-5">
        <AdminInput
          id="admin-create-alias"
          label={t('users.create.alias')}
          value={values.alias}
          onChange={event => set('alias', event.target.value)}
          onBlur={() => blur('alias')}
          disabled={saving}
          maxLength={16}
          autoComplete="off"
          autoCapitalize="none"
          error={(touched || taken.alias) && errors.alias ? errors.alias : null}
        />
        <AdminInput
          id="admin-create-email"
          label={t('users.create.email')}
          value={values.email}
          onChange={event => set('email', event.target.value)}
          onBlur={() => blur('email')}
          disabled={saving}
          type="email"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="none"
          error={(touched || taken.email) && errors.email ? errors.email : null}
        />
        <AdminPasswordFields
          password={values.password}
          repeat={repeat}
          onPassword={value => set('password', value)}
          onRepeat={value => {
            setRepeat(value);
            setServerError(null);
          }}
          touched={touched}
          passwordError={errors.password}
          repeatError={repeatError}
          disabled={saving}
        />
        <AdminSwitch
          id="admin-create-confirmed"
          label={t('users.create.confirmed')}
          description={t('users.create.confirmedHint')}
          checked={values.confirmed}
          onChange={checked => setValues(prev => ({ ...prev, confirmed: checked }))}
          disabled={saving}
        />
        <p className="text-caption text-muted-foreground">{t('users.create.note')}</p>
        {serverError && (
          <p className="text-caption text-destructive" role="alert">
            {t(serverError)}
          </p>
        )}
      </div>
    </AdminDetailDrawer>
  );
};
