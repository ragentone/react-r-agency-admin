import { AdminButton, AdminField } from '@ui/admin-kit';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export interface IAdminPasswordFieldsProps {
  password: string;
  repeat: string;
  onPassword: (value: string) => void;
  onRepeat: (value: string) => void;
  /** Show the validation messages. */
  touched: boolean;
  passwordError: string | null;
  repeatError: string | null;
  disabled?: boolean;
}

/** Password + repeat, one eye button shows / hides both. */
export const AdminPasswordFields: React.FC<IAdminPasswordFieldsProps> = ({
  password,
  repeat,
  onPassword,
  onRepeat,
  touched,
  passwordError,
  repeatError,
  disabled,
}) => {
  const { t } = useTranslation('admin-user');
  const [visible, setVisible] = useState(false);

  const item = (
    id: string,
    label: string,
    value: string,
    onChange: (value: string) => void,
    error: string | null,
    toggle: boolean
  ) => (
    <AdminField id={id} label={label} error={touched ? error : null}>
      <div className="relative">
        <Input
          id={id}
          size="xl"
          type={toggle && visible ? 'text' : 'password'}
          value={value}
          onChange={event => onChange(event.target.value)}
          aria-invalid={(touched && Boolean(error)) || undefined}
          disabled={disabled}
          autoComplete="new-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={64}
          className="border-border/50 pr-14"
        />
        {toggle && (
          <AdminButton
            type="button"
            variant="ghost"
            size="icon-md"
            onClick={() => setVisible(prev => !prev)}
            aria-label={t(visible ? 'users.create.hidePassword' : 'users.create.showPassword')}
            aria-pressed={visible}
            className="absolute top-1/2 right-1.5 -translate-y-1/2"
            icon={
              visible ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )
            }
          />
        )}
      </div>
    </AdminField>
  );

  return (
    <>
      {item(
        'admin-create-password',
        t('users.create.password'),
        password,
        onPassword,
        passwordError,
        true
      )}
      {item(
        'admin-create-repeat',
        t('users.create.passwordRepeat'),
        repeat,
        onRepeat,
        repeatError,
        false
      )}
    </>
  );
};
